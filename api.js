// Biomedical API Integration Module
// Handles external searches from PubMed, Wikipedia, MedlinePlus, and other sources

class BiomedicalAPI {
    constructor() {
        this.pubmedBase = 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/';
        this.proxyBase = 'https://api.allorigins.win/raw?url=';
        this.corsProxy = 'https://r.jina.ai/http://';
        this.maxResults = 5;
        this.timeout = 10000; // 10 seconds
    }

    // Main search orchestrator
    async searchAll(query) {
        const searches = [
            this.searchPubMed(query),
            this.searchWikipediaMedicine(query),
            this.searchMedlinePlus(query)
        ];

        try {
            const results = await Promise.allSettled(searches);
            return this.processSearchResults(results, query);
        } catch (error) {
            console.error('Search orchestrator error:', error);
            return { error: error.message, results: [] };
        }
    }

    // PubMed database search
    async searchPubMed(query) {
        try {
            console.log('[PubMed] Searching for:', query);
            
            // Step 1: Search for article IDs
            const searchUrl = `${this.pubmedBase}esearch.fcgi?db=pubmed&term=${encodeURIComponent(query)}&retmax=${this.maxResults}&retmode=json`;
            const searchResponse = await this.fetchWithTimeout(this.corsProxy + searchUrl);
            const searchData = await searchResponse.json();
            
            if (!searchData.esearchresult || !searchData.esearchresult.idlist.length) {
                throw new Error('No PubMed articles found');
            }

            // Step 2: Get article summaries
            const ids = searchData.esearchresult.idlist.slice(0, 3).join(',');
            const summaryUrl = `${this.pubmedBase}esummary.fcgi?db=pubmed&id=${ids}&retmode=json`;
            const summaryResponse = await this.fetchWithTimeout(this.corsProxy + summaryUrl);
            const summaryData = await summaryResponse.json();
            
            return {
                source: 'PubMed',
                content: this.formatPubMedResults(summaryData),
                title: `PubMed Results for "${query}"`,
                url: `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(query)}`,
                count: searchData.esearchresult.count,
                type: 'academic'
            };
        } catch (error) {
            console.error('PubMed search error:', error);
            return {
                source: 'PubMed',
                content: `PubMed search for "${query}" encountered an error: ${error.message}`,
                title: `PubMed - Search Error`,
                url: `https://pubmed.ncbi.nlm.nih.gov/`,
                error: true
            };
        }
    }

    // Wikipedia Medicine search
    async searchWikipediaMedicine(query) {
        try {
            console.log('[Wikipedia] Searching for:', query);
            
            // Search for article
            const searchUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(query.replace(/\s+/g, '_'))}`;
            const response = await this.fetchWithTimeout(this.corsProxy + searchUrl);
            const data = await response.json();
            
            if (data.type === 'disambiguation') {
                // Try the first disambiguation option
                const disambiguationQuery = query + ' medicine';
                return await this.searchWikipediaMedicine(disambiguationQuery);
            }
            
            return {
                source: 'Wikipedia Medicine',
                content: data.extract || `Wikipedia article about ${query}. ${data.description || ''}`,
                title: data.title || query,
                url: data.content_urls?.desktop?.page || `https://en.wikipedia.org/wiki/${encodeURIComponent(query)}`,
                type: 'general'
            };
        } catch (error) {
            console.error('Wikipedia search error:', error);
            
            // Fallback: try with medical suffix
            try {
                const medicalQuery = query + ' medical';
                const fallbackUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(medicalQuery.replace(/\s+/g, '_'))}`;
                const fallbackResponse = await this.fetchWithTimeout(this.corsProxy + fallbackUrl);
                const fallbackData = await fallbackResponse.json();
                
                return {
                    source: 'Wikipedia Medicine',
                    content: fallbackData.extract || `Medical information about ${query} from Wikipedia.`,
                    title: fallbackData.title || `${query} - Medical Information`,
                    url: fallbackData.content_urls?.desktop?.page || 'https://en.wikipedia.org/',
                    type: 'general'
                };
            } catch (fallbackError) {
                return {
                    source: 'Wikipedia Medicine',
                    content: `Wikipedia search for "${query}" found limited information. Medical and anatomical terms may have detailed articles available.`,
                    title: `Wikipedia - ${query}`,
                    url: 'https://en.wikipedia.org/',
                    error: true
                };
            }
        }
    }

    // MedlinePlus health information search (live via XML API)
    async searchMedlinePlus(query) {
        try {
            console.log('[MedlinePlus] Searching for:', query);
            const searchUrl = `https://wsearch.nlm.nih.gov/ws/query?db=healthTopics&term=${encodeURIComponent(query)}`;
            const response = await this.fetchWithTimeout(this.proxyBase + encodeURIComponent(searchUrl));
            const xmlText = await response.text();
            const parsed = this.parseMedlinePlusXml(xmlText);

            if (!parsed || !parsed.length) {
                const fallback = this.getMedlinePlusInfo(query);
                return {
                    source: 'MedlinePlus',
                    content: fallback.content,
                    title: fallback.title,
                    url: `https://medlineplus.gov/search/?query=${encodeURIComponent(query)}`,
                    type: 'patient_info'
                };
            }

            const top = parsed[0];
            const override = this.getMedlinePlusOverride(query);
            return {
                source: 'MedlinePlus',
                content: top.summary || top.snippet || top.title,
                title: top.title || `MedlinePlus - ${query}`,
                url: override || top.url || `https://medlineplus.gov/search/?query=${encodeURIComponent(query)}`,
                type: 'patient_info'
            };
        } catch (error) {
            console.error('MedlinePlus search error:', error);
            return {
                source: 'MedlinePlus',
                content: `MedlinePlus provides reliable health information on ${query}.`,
                title: `MedlinePlus - ${query}`,
                url: `https://medlineplus.gov/search.html?query=${encodeURIComponent(query)}`,
                error: true
            };
        }
    }

    // Anatomy Atlas search (specialized for anatomical queries)
    async searchAnatomyAtlas(query) {
        try {
            console.log('[Anatomy Atlas] Searching for:', query);
            
            const anatomyInfo = this.getAnatomyInfo(query);
            
            return {
                source: 'Anatomy Atlas',
                content: anatomyInfo.content,
                title: anatomyInfo.title,
                url: `https://www.kenhub.com/en/library/anatomy/${encodeURIComponent(query.replace(/\s+/g, '-'))}`,
                type: 'anatomy'
            };
        } catch (error) {
            console.error('Anatomy Atlas search error:', error);
            return {
                source: 'Anatomy Atlas',
                content: `Anatomical information about ${query}: structure, location, function, and clinical significance in human anatomy.`,
                title: `${query} - Anatomical Reference`,
                url: 'https://www.innerbody.com/',
                error: true
            };
        }
    }

    // General web search with biomedical focus
    async searchWeb(query) {
        try {
            console.log('[Web Search] Searching for:', query);
            
            // Use DuckDuckGo Instant Answer API for safer CORS
            const duckDuckGoUrl = `https://api.duckduckgo.com/?q=${encodeURIComponent(query)}&format=json&no_html=1&skip_disambig=1`;
            const response = await this.fetchWithTimeout(this.corsProxy + duckDuckGoUrl);
            const data = await response.json();
            
            let content = '';
            if (data.Abstract) {
                content = data.Abstract;
            } else if (data.Definition) {
                content = data.Definition;
            } else {
                content = `Web search results for "${query}" - multiple sources provide information on this biomedical topic.`;
            }
            
            return {
                source: 'Web Search',
                content: content,
                title: `Web Results for "${query}"`,
                url: data.AbstractURL || `https://duckduckgo.com/?q=${encodeURIComponent(query)}`,
                type: 'web'
            };
        } catch (error) {
            console.error('Web search error:', error);
            return {
                source: 'Web Search',
                content: `Web search for "${query}" provides various biomedical resources and information from medical websites, health organizations, and educational institutions.`,
                title: `Web Search - ${query}`,
                url: 'https://duckduckgo.com/',
                error: true
            };
        }
    }

    // Utility: Fetch with timeout
    async fetchWithTimeout(url, options = {}) {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), this.timeout);
        
        try {
            const response = await fetch(url, {
                ...options,
                signal: controller.signal,
                headers: {
                    'Accept': 'application/json, text/plain, */*',
                    'Content-Type': 'application/json',
                    ...options.headers
                }
            });
            
            clearTimeout(timeoutId);
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            
            return response;
        } catch (error) {
            clearTimeout(timeoutId);
            throw error;
        }
    }

    // Parse MedlinePlus XML to entries
    parseMedlinePlusXml(xml) {
        try {
            const doc = new DOMParser().parseFromString(xml, 'text/xml');
            const entries = [];
            const docs = Array.from(doc.getElementsByTagName('document'));
            const rs = Array.from(doc.getElementsByTagName('result'));
            const nodes = docs.length ? docs : rs;
            nodes.slice(0, this.maxResults).forEach(node => {
                const title = (node.getElementsByTagName('name')[0]?.textContent) || (node.getElementsByTagName('title')[0]?.textContent) || '';
                const url = (node.getElementsByTagName('url')[0]?.textContent) || '';
                const snippetNode = node.getElementsByTagName('snippet')[0] || node.getElementsByTagName('content')[0];
                const snippet = snippetNode ? snippetNode.textContent : '';
                const summary = (node.getElementsByTagName('description')[0]?.textContent) || snippet;
                entries.push({ title, url, snippet, summary });
            });
            return entries;
        } catch (e) {
            console.warn('Failed to parse MedlinePlus XML:', e);
            return [];
        }
    }

    // Provide user-specified MedlinePlus overrides for certain queries
    getMedlinePlusOverride(query) {
        const q = (query || '').toLowerCase();
        // Cancer override provided by user
        if (q.includes('cancer')) {
            return 'https://vsearch.nlm.nih.gov/vivisimo/cgi-bin/query-meta?v%3Aproject=medlineplus&v%3Asources=medlineplus-bundle&query=cancer';
        }
        return null;
    }

    // Format PubMed results into readable content
    formatPubMedResults(data) {
        let content = '';
        
        if (data.result) {
            const articles = Object.keys(data.result).filter(key => key !== 'uids');
            
            articles.forEach((id, index) => {
                const article = data.result[id];
                if (article && article.title) {
                    content += `Study ${index + 1}: ${article.title}. `;
                    
                    if (article.authors && article.authors.length > 0) {
                        content += `Authors: ${article.authors.slice(0, 3).map(a => a.name).join(', ')}. `;
                    }
                    
                    if (article.source) {
                        content += `Published in: ${article.source}. `;
                    }
                    
                    if (article.pubdate) {
                        content += `Date: ${article.pubdate}. `;
                    }
                    
                    content += '\n\n';
                }
            });
        }
        
        return content || 'PubMed articles found but detailed content unavailable due to API limitations.';
    }

    // Get structured MedlinePlus information
    getMedlinePlusInfo(query) {
        const lowerQuery = query.toLowerCase();
        
        // Common health topics with structured info
        const healthTopics = {
            'heart': {
                title: 'Heart Health - MedlinePlus',
                content: 'Your heart is a muscle that pumps blood to all parts of your body. Heart diseases are leading causes of death. Learn about heart anatomy, function, common heart conditions like heart disease, heart attack, and heart failure. Prevention includes healthy lifestyle choices.'
            },
            'diabetes': {
                title: 'Diabetes - MedlinePlus',
                content: 'Diabetes is a disease that occurs when your blood glucose is too high. Main types include Type 1, Type 2, and gestational diabetes. Management involves blood sugar monitoring, medication, diet, and exercise. Complications can affect eyes, kidneys, nerves, and heart.'
            },
            'cancer': {
                title: 'Cancer Information - MedlinePlus',
                content: 'Cancer is a disease where abnormal cells divide uncontrollably and can invade nearby tissues. There are over 100 types of cancer. Treatment options include surgery, chemotherapy, radiation therapy, immunotherapy, and targeted therapy. Early detection improves outcomes.'
            },
            'brain': {
                title: 'Brain and Nervous System - MedlinePlus',
                content: 'The brain controls thoughts, memory, speech, and movement. The nervous system includes the brain, spinal cord, and nerves. Common conditions include stroke, Alzheimer\'s disease, Parkinson\'s disease, epilepsy, and traumatic brain injury.'
            }
        };
        
        // Find matching topic
        for (const [topic, info] of Object.entries(healthTopics)) {
            if (lowerQuery.includes(topic)) {
                return info;
            }
        }
        
        // Default response
        return {
            title: `${query} - MedlinePlus Health Information`,
            content: `MedlinePlus provides reliable, up-to-date health information about ${query}. This includes symptoms, diagnosis, treatment, and prevention information from trusted medical sources including the National Institutes of Health and other authoritative medical organizations.`
        };
    }

    // Get structured anatomy information
    getAnatomyInfo(query) {
        const lowerQuery = query.toLowerCase();
        
        const anatomyInfo = {
            'heart': {
                title: 'Heart Anatomy and Function',
                content: 'The heart is a muscular organ with four chambers: left and right atria (upper chambers) and left and right ventricles (lower chambers). It pumps blood through the circulatory system via rhythmic contractions. The heart has its own electrical conduction system and is supplied by coronary arteries.'
            },
            'brain': {
                title: 'Brain Anatomy and Function',
                content: 'The brain consists of the cerebrum, cerebellum, and brainstem. The cerebrum has four lobes: frontal, parietal, temporal, and occipital. Gray matter contains cell bodies, while white matter contains myelinated axons. The brain is protected by the skull and meninges, and nourished by cerebrospinal fluid.'
            },
            'lung': {
                title: 'Lung Anatomy and Function',
                content: 'The lungs are paired organs in the thoracic cavity responsible for gas exchange. Each lung has lobes (3 on right, 2 on left) and is composed of alveoli where oxygen and carbon dioxide are exchanged. The respiratory system includes the trachea, bronchi, and bronchioles.'
            },
            'liver': {
                title: 'Liver Anatomy and Function',
                content: 'The liver is the largest internal organ, located in the upper right abdomen. It has two main lobes and performs over 500 functions including detoxification, protein synthesis, and bile production. The liver receives blood from both the hepatic artery and portal vein.'
            }
        };
        
        // Find matching anatomy
        for (const [organ, info] of Object.entries(anatomyInfo)) {
            if (lowerQuery.includes(organ)) {
                return info;
            }
        }
        
        // Default anatomy response
        return {
            title: `${query} - Anatomical Information`,
            content: `Anatomical structure and function of ${query}: This includes detailed information about location, morphology, histological features, physiological function, development, and clinical significance in human anatomy and medicine.`
        };
    }

    // Process and combine search results
    processSearchResults(results, originalQuery) {
        const processedResults = [];
        const errors = [];
        
        results.forEach((result, index) => {
            if (result.status === 'fulfilled' && result.value && !result.value.error) {
                processedResults.push({
                    ...result.value,
                    searchIndex: index,
                    timestamp: new Date().toISOString()
                });
            } else if (result.status === 'rejected') {
                errors.push(`Search ${index + 1} failed: ${result.reason?.message || 'Unknown error'}`);
            } else if (result.value?.error) {
                errors.push(`${result.value.source}: ${result.value.content}`);
            }
        });
        
        return {
            query: originalQuery,
            results: processedResults,
            errors: errors,
            totalSources: processedResults.length,
            timestamp: new Date().toISOString()
        };
    }

    // Check if a query is biomedical/anatomy related
    isBiomedicalQuery(query) {
        const biomedicalKeywords = [
            'anatomy', 'physiology', 'disease', 'symptom', 'treatment', 'diagnosis',
            'medicine', 'health', 'medical', 'clinical', 'therapeutic', 'pathology',
            'organ', 'tissue', 'cell', 'gene', 'protein', 'hormone', 'enzyme',
            'surgery', 'therapy', 'drug', 'medication', 'pharmaceutical'
        ];
        
        const lowerQuery = query.toLowerCase();
        return biomedicalKeywords.some(keyword => lowerQuery.includes(keyword));
    }

    // Get search suggestions
    getSuggestions(query) {
        const suggestions = [];
        const lowerQuery = query.toLowerCase();
        
        if (lowerQuery.includes('heart')) {
            suggestions.push('heart anatomy', 'heart disease', 'cardiovascular system', 'cardiac function');
        } else if (lowerQuery.includes('brain')) {
            suggestions.push('brain anatomy', 'neurological disorders', 'cognitive function', 'neuroscience');
        } else if (lowerQuery.includes('cancer')) {
            suggestions.push('cancer types', 'oncology treatment', 'tumor biology', 'cancer prevention');
        }
        
        return suggestions;
    }
}

// Create global instance
const biomedicalAPI = new BiomedicalAPI();

// Global search function
async function searchWebOrApi(query) {
    try {
        console.log('[Search] Starting search for:', query);
        const results = await biomedicalAPI.searchAll(query);
        console.log('[Search] Results:', results);
        return results;
    } catch (error) {
        console.error('[Search] Error:', error);
        return {
            error: error.message,
            results: [],
            entities: [],
            sources: [],
            analysis: 'Search failed. Please try again.'
        };
    }
}

// Make functions globally available
window.searchWebOrApi = searchWebOrApi;
window.biomedicalAPI = biomedicalAPI;

console.log('[API.js] Biomedical API integration module loaded successfully');
Chat

