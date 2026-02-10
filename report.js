// Intelligent Report Generation Module
// Creates structured medical reports from search results and analysis

export class ReportGenerator {
    constructor() {
        this.templates = {
            medical: {
                sections: ['overview', 'symptoms', 'causes', 'treatment', 'prognosis'],
                confidence_threshold: 0.7,
                focus: 'clinical'
            },
            anatomy: {
                sections: ['structure', 'location', 'function', 'clinical_significance'],
                confidence_threshold: 0.8,
                focus: 'anatomical'
            },
            pharmacology: {
                sections: ['mechanism', 'indications', 'dosage', 'side_effects', 'contraindications'],
                confidence_threshold: 0.9,
                focus: 'pharmaceutical'
            },
            disease: {
                sections: ['definition', 'epidemiology', 'pathophysiology', 'diagnosis', 'management'],
                confidence_threshold: 0.8,
                focus: 'pathological'
            }
        };
        
        this.reportCounter = 0;
    }

    // Main report generation function
    async generateReport(searchResults) {
        this.reportCounter++;
        
        const reportType = this.determineReportType(searchResults.query);
        const template = this.templates[reportType] || this.templates.medical;
        
        console.log(`[Report Generator] Creating ${reportType} report for: "${searchResults.query}"`);
        
        const report = {
            id: `report_${this.reportCounter}_${Date.now()}`,
            query: searchResults.query,
            reportType: reportType,
            template: template.focus,
            timestamp: new Date().toISOString(),
            sourceCount: searchResults.sources ? searchResults.sources.length : 0,
            confidence: this.calculateConfidence(searchResults),
            summary: this.generateSummary(searchResults, reportType),
            keyFindings: this.extractKeyFindings(searchResults),
            recommendations: this.generateRecommendations(searchResults, reportType),
            sections: this.generateSections(searchResults, template),
            entities: this.categorizeEntities(searchResults.entities || []),
            credibilityAssessment: this.assessOverallCredibility(searchResults),
            evidenceLevel: this.determineEvidenceLevel(searchResults),
            metadata: this.generateMetadata(searchResults, reportType)
        };

        return report;
    }

    // Determine the type of report based on query content
    determineReportType(query) {
        const lowerQuery = query.toLowerCase();
        
        // Check for anatomy-related terms
        if (this.isAnatomyQuery(lowerQuery)) return 'anatomy';
        
        // Check for drug/medication terms
        if (this.isPharmacologyQuery(lowerQuery)) return 'pharmacology';
        
        // Check for disease/condition terms
        if (this.isDiseaseQuery(lowerQuery)) return 'disease';
        
        // Default to general medical
        return 'medical';
    }

    isAnatomyQuery(query) {
        const anatomyKeywords = [
            'anatomy', 'structure', 'organ', 'tissue', 'bone', 'muscle', 'system',
            'location', 'morphology', 'histology', 'development', 'embryology',
            'nervous system', 'circulatory system', 'respiratory system'
        ];
        return anatomyKeywords.some(keyword => query.includes(keyword));
    }

    isPharmacologyQuery(query) {
        const drugKeywords = [
            'drug', 'medication', 'pharmaceutical', 'therapy', 'treatment', 'dose',
            'dosage', 'side effects', 'mechanism of action', 'pharmacokinetics',
            'contraindications', 'interactions', 'adverse effects'
        ];
        return drugKeywords.some(keyword => query.includes(keyword));
    }

    isDiseaseQuery(query) {
        const diseaseKeywords = [
            'disease', 'disorder', 'syndrome', 'condition', 'pathology', 'illness',
            'infection', 'cancer', 'diabetes', 'hypertension', 'symptoms', 'diagnosis'
        ];
        return diseaseKeywords.some(keyword => query.includes(keyword));
    }

    // Calculate overall confidence score
    calculateConfidence(searchResults) {
        if (!searchResults.sources || searchResults.sources.length === 0) {
            return 'Very Low';
        }
        
        const sourceCount = searchResults.sources.length;
        const avgCredibility = searchResults.sources.reduce((sum, source) => 
            sum + (source.credibility?.score || 0.5), 0) / sourceCount;
        
        const hasAcademicSources = searchResults.sources.some(s => 
            s.source === 'PubMed' || s.type === 'academic');
        
        const hasMultipleSources = sourceCount >= 3;
        
        let confidenceScore = avgCredibility;
        
        // Boost for academic sources
        if (hasAcademicSources) confidenceScore += 0.1;
        
        // Boost for multiple sources
        if (hasMultipleSources) confidenceScore += 0.1;
        
        // Determine confidence level
        if (confidenceScore >= 0.9) return 'Very High';
        if (confidenceScore >= 0.8) return 'High';
        if (confidenceScore >= 0.6) return 'Medium';
        if (confidenceScore >= 0.4) return 'Low';
        return 'Very Low';
    }

    // Generate executive summary
    generateSummary(searchResults, reportType) {
        const query = searchResults.query;
        const sourceCount = searchResults.sources ? searchResults.sources.length : 0;
        const hasHighCredibilitySources = searchResults.sources ? 
            searchResults.sources.some(s => s.credibility?.score > 0.7) : false;

        let summary = `## Executive Summary\n\n`;
        summary += `This ${reportType} report analyzes information about "${query}" based on ${sourceCount} source${sourceCount !== 1 ? 's' : ''}. `;
        
        if (hasHighCredibilitySources) {
            summary += "The analysis includes high-credibility medical and scientific sources, providing reliable information for clinical and educational purposes. ";
        } else if (sourceCount > 0) {
            summary += "Information has been gathered from various sources with mixed credibility levels. ";
        } else {
            summary += "Limited source information was available for analysis. ";
        }

        // Add entity-based insights
        if (searchResults.entities && searchResults.entities.length > 0) {
            const entityTypes = [...new Set(searchResults.entities.map(e => e[0].split(':')[0]))];
            const topEntities = searchResults.entities.slice(0, 3).map(e => e[0].split(':')[1] || e[0]);
            
            summary += `Key biomedical areas identified include ${entityTypes.join(', ')}. `;
            summary += `Primary entities of interest: ${topEntities.join(', ')}. `;
        }

        // Add report-type specific context
        switch (reportType) {
            case 'anatomy':
                summary += "This anatomical analysis focuses on structure, function, and clinical relevance.";
                break;
            case 'pharmacology':
                summary += "This pharmaceutical analysis covers mechanism of action, therapeutic use, and safety considerations.";
                break;
            case 'disease':
                summary += "This pathological analysis examines etiology, pathophysiology, diagnosis, and management strategies.";
                break;
            default:
                summary += "This medical analysis provides comprehensive information for healthcare decision-making.";
        }

        return summary;
    }

    // Extract key findings from sources
    extractKeyFindings(searchResults) {
        const findings = [];
        
        if (!searchResults.sources) {
            return ["Limited source information available for analysis."];
        }
        
        // Extract from high-credibility sources first
        const reliableSources = searchResults.sources
            .filter(s => s.credibility?.score > 0.6)
            .sort((a, b) => (b.credibility?.score || 0) - (a.credibility?.score || 0));
            
        reliableSources.forEach((source, index) => {
            if (source.data?.content && findings.length < 8) {
                const sentences = this.extractKeysentences(source.data.content, source.source);
                findings.push(...sentences);
            }
        });

        // If not enough findings, include from other sources
        if (findings.length < 5) {
            const otherSources = searchResults.sources.filter(s => (s.credibility?.score || 0) <= 0.6);
            otherSources.forEach(source => {
                if (source.data?.content && findings.length < 8) {
                    const sentences = this.extractKeysentences(source.data.content, source.source);
                    findings.push(...sentences);
                }
            });
        }

        return findings.length > 0 ? findings.slice(0, 6) : ["No specific findings could be extracted from available sources."];
    }

    // Extract key sentences from content
    extractKeysentences(content, sourceName) {
        const sentences = content.split(/[.!?]+/).filter(s => s.trim().length > 20);
        const keysentences = [];
        
        // Look for sentences with important keywords
        const importantKeywords = [
            'treatment', 'diagnosis', 'symptoms', 'causes', 'function', 'structure',
            'mechanism', 'therapy', 'prevention', 'management', 'research', 'study'
        ];
        
        sentences.forEach(sentence => {
            const lowerSentence = sentence.toLowerCase();
            const hasImportantKeyword = importantKeywords.some(keyword => 
                lowerSentence.includes(keyword));
            
            if (hasImportantKeyword && sentence.trim().length > 30 && keysentences.length < 3) {
                keysentences.push(`${sentence.trim()} (${sourceName})`);
            }
        });
        
        // If no keyword-based sentences, take first meaningful sentences
        if (keysentences.length === 0 && sentences.length > 0) {
            keysentences.push(`${sentences[0].trim()} (${sourceName})`);
        }
        
        return keysentences;
    }

    // Generate recommendations based on query type and findings
    generateRecommendations(searchResults, reportType) {
        const recommendations = [];
        const query = searchResults.query.toLowerCase();
        
        // Universal medical disclaimer
        recommendations.push("**Medical Disclaimer**: This information is for educational purposes only. Always consult qualified healthcare professionals for personalized medical advice, diagnosis, and treatment decisions.");
        
        // Report-type specific recommendations
        switch (reportType) {
            case 'anatomy':
                recommendations.push("Consider consulting anatomical atlases, 3D models, or medical imaging for enhanced visual understanding of anatomical structures.");
                recommendations.push("For clinical correlation, review how anatomical variations might impact medical procedures or disease presentations.");
                break;
                
            case 'pharmacology':
                recommendations.push("Verify drug information with current prescribing guidelines and consult pharmacists for interaction screening.");
                recommendations.push("Monitor for adverse effects and report any unexpected reactions to healthcare providers.");
                recommendations.push("Consider patient-specific factors such as age, kidney function, and other medications when evaluating drug therapy.");
                break;
                
            case 'disease':
                recommendations.push("Seek early medical evaluation if experiencing symptoms mentioned in this analysis.");
                recommendations.push("Discuss prevention strategies and risk factors with your healthcare provider.");
                recommendations.push("Stay informed about current treatment guidelines and emerging therapeutic options.");
                break;
                
            default:
                recommendations.push("Cross-reference information with multiple authoritative medical sources.");
                recommendations.push("Consider the currency of medical information, as guidelines and treatments evolve rapidly.");
        }
        
        // Query-specific recommendations
        if (query.includes('symptom') || query.includes('pain') || query.includes('fever')) {
            recommendations.push("Monitor symptoms closely and seek immediate medical attention if symptoms worsen or new concerning symptoms develop.");
        }
        
        if (query.includes('emergency') || query.includes('acute') || query.includes('severe')) {
            recommendations.push("⚠️ **Emergency Situations**: For severe or acute symptoms, seek immediate emergency medical care or call emergency services.");
        }
        
        // Source-based recommendations
        if (!searchResults.sources || searchResults.sources.length < 3) {
            recommendations.push("Seek additional authoritative sources for comprehensive understanding of this topic.");
        }
        
        const hasLowCredibilitySources = searchResults.sources ? 
            searchResults.sources.some(s => (s.credibility?.score || 0) < 0.5) : false;
        
        if (hasLowCredibilitySources) {
            recommendations.push("Verify information from additional high-credibility medical sources before making health decisions.");
        }

        return recommendations;
    }

    // Generate detailed sections based on template
    generateSections(searchResults, template) {
        const sections = {};
        
        template.sections.forEach(sectionName => {
            sections[sectionName] = {
                title: this.formatSectionTitle(sectionName),
                content: this.generateSectionContent(searchResults, sectionName),
                sources: searchResults.sources ? searchResults.sources.map(s => s.source) : [],
                wordCount: 0
            };
            
            // Calculate word count
            sections[sectionName].wordCount = sections[sectionName].content.split(/\s+/).length;
        });
        
        return sections;
    }

    formatSectionTitle(sectionName) {
        const titleMap = {
            'overview': 'Overview & Background',
            'symptoms': 'Signs & Symptoms',
            'causes': 'Etiology & Risk Factors',
            'treatment': 'Treatment & Management',
            'prognosis': 'Prognosis & Outcomes',
            'structure': 'Anatomical Structure',
            'location': 'Anatomical Location',
            'function': 'Physiological Function',
            'clinical_significance': 'Clinical Significance',
            'mechanism': 'Mechanism of Action',
            'indications': 'Therapeutic Indications',
            'dosage': 'Dosage & Administration',
            'side_effects': 'Adverse Effects',
            'contraindications': 'Contraindications',
            'definition': 'Definition & Classification',
            'epidemiology': 'Epidemiology',
            'pathophysiology': 'Pathophysiology',
            'diagnosis': 'Diagnosis & Assessment',
            'management': 'Clinical Management'
        };
        
        return titleMap[sectionName] || sectionName.split('_').map(word => 
            word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    }

    generateSectionContent(searchResults, sectionName) {
        // Aggregate relevant content from all sources
        const relevantContent = searchResults.sources ? 
            searchResults.sources
                .filter(s => s.data?.content)
                .map(s => s.data.content)
                .join(' ') : '';
        
        if (relevantContent.length > 0) {
            // Extract section-specific information
            const sectionContent = this.extractSectionSpecificContent(relevantContent, sectionName);
            return sectionContent || this.generateFallbackContent(searchResults.query, sectionName);
        }
        
        return this.generateFallbackContent(searchResults.query, sectionName);
    }

    extractSectionSpecificContent(content, sectionName) {
        const sectionKeywords = {
            'overview': ['overview', 'background', 'introduction', 'general', 'about'],
            'symptoms': ['symptoms', 'signs', 'manifestations', 'presentation', 'clinical features'],
            'causes': ['causes', 'etiology', 'risk factors', 'pathogenesis', 'factors'],
            'treatment': ['treatment', 'therapy', 'management', 'intervention', 'therapeutic'],
            'structure': ['structure', 'anatomy', 'morphology', 'composition', 'architecture'],
            'function': ['function', 'physiology', 'role', 'purpose', 'mechanism'],
            'diagnosis': ['diagnosis', 'diagnostic', 'assessment', 'evaluation', 'testing']
        };
        
        const keywords = sectionKeywords[sectionName] || [sectionName];
        const sentences = content.split(/[.!?]+/);
        
        const relevantSentences = sentences.filter(sentence => {
            const lowerSentence = sentence.toLowerCase();
            return keywords.some(keyword => lowerSentence.includes(keyword)) && 
                   sentence.trim().length > 20;
        });
        
        if (relevantSentences.length > 0) {
            return relevantSentences.slice(0, 3).join('. ').trim() + '.';
        }
        
        return null;
    }

    generateFallbackContent(query, sectionName) {
        const fallbackContent = {
            'overview': `This section provides background information about ${query}. Additional research from authoritative medical sources is recommended for comprehensive understanding.`,
            'symptoms': `Clinical signs and symptoms related to ${query} vary among individuals. Consult healthcare providers for proper symptom evaluation and diagnosis.`,
            'causes': `The underlying causes and risk factors for ${query} are multifactorial. Medical evaluation can help identify specific contributing factors.`,
            'treatment': `Treatment approaches for ${query} should be individualized based on specific circumstances. Healthcare providers can recommend appropriate therapeutic options.`,
            'structure': `The anatomical structure of ${query} includes specific morphological features. Reference detailed anatomical resources for comprehensive structural information.`,
            'function': `The physiological function of ${query} involves complex biological processes. Medical textbooks and research literature provide detailed functional descriptions.`,
            'diagnosis': `Diagnosis of conditions related to ${query} requires clinical evaluation and appropriate diagnostic testing as determined by healthcare providers.`
        };
        
        return fallbackContent[sectionName] || 
               `Information about ${sectionName.replace('_', ' ')} for ${query} requires additional research from specialized medical sources.`;
    }

    // Categorize extracted entities
    categorizeEntities(entities) {
        const categorized = {
            diseases: [],
            anatomy: [],
            drugs: [],
            procedures: [],
            genes: [],
            symptoms: [],
            other: []
        };
        
        entities.forEach(([entityString, count]) => {
            const [category, term] = entityString.split(':');
            const entityInfo = { term: term || entityString, count: count };
            
            if (categorized[category]) {
                categorized[category].push(entityInfo);
            } else {
                categorized.other.push(entityInfo);
            }
        });
        
        return categorized;
    }

    // Assess overall credibility of sources
    assessOverallCredibility(searchResults) {
        if (!searchResults.sources || searchResults.sources.length === 0) {
            return {
                score: 0,
                level: 'Insufficient Data',
                assessment: 'No sources available for credibility analysis.'
            };
        }
        
        const scores = searchResults.sources.map(s => s.credibility?.score || 0.5);
        const avgScore = scores.reduce((sum, score) => sum + score, 0) / scores.length;
        
        const academicSources = searchResults.sources.filter(s => s.source === 'PubMed' || s.type === 'academic').length;
        const totalSources = searchResults.sources.length;
        
        let level, assessment;
        
        if (avgScore >= 0.8 && academicSources >= 1) {
            level = 'High';
            assessment = 'Sources include high-credibility academic and institutional references.';
        } else if (avgScore >= 0.6) {
            level = 'Medium';
            assessment = 'Sources provide generally reliable information with moderate credibility.';
        } else if (avgScore >= 0.4) {
            level = 'Low';
            assessment = 'Sources have limited credibility; verification from authoritative sources recommended.';
        } else {
            level = 'Very Low';
            assessment = 'Sources have questionable credibility; seek information from established medical authorities.';
        }
        
        return {
            score: avgScore,
            level: level,
            assessment: assessment,
            academicSourceCount: academicSources,
            totalSourceCount: totalSources
        };
    }

    // Determine evidence level based on source types
    determineEvidenceLevel(searchResults) {
        if (!searchResults.sources || searchResults.sources.length === 0) {
            return {
                level: 'Level 8',
                description: 'Insufficient evidence available',
                quality: 'Very Low'
            };
        }
        
        const hasAcademic = searchResults.sources.some(s => s.source === 'PubMed');
        const hasInstitutional = searchResults.sources.some(s => 
            s.source === 'MedlinePlus' || s.url?.includes('.gov'));
        const sourceCount = searchResults.sources.length;
        
        let level, description, quality;
        
        if (hasAcademic && sourceCount >= 3) {
            level = 'Level 2-3';
            description = 'Academic literature with institutional support';
            quality = 'High';
        } else if (hasAcademic) {
            level = 'Level 4-5';
            description = 'Limited academic evidence available';
            quality = 'Medium';
        } else if (hasInstitutional) {
            level = 'Level 6';
            description = 'Institutional and expert consensus information';
            quality = 'Medium';
        } else {
            level = 'Level 7-8';
            description = 'General web content and reference materials';
            quality = 'Low';
        }
        
        return { level, description, quality };
    }

    // Generate metadata for the report
    generateMetadata(searchResults, reportType) {
        return {
            generationTime: new Date().toISOString(),
            reportVersion: '2.0',
            analysisEngine: 'Biomedical Relevance Analyzer',
            queryProcessingTime: 'N/A',
            sourceTypes: searchResults.sources ? 
                [...new Set(searchResults.sources.map(s => s.source))] : [],
            entityCount: searchResults.entities ? searchResults.entities.length : 0,
            wordCount: this.calculateTotalWordCount(searchResults),
            reportFormat: reportType,
            qualityScore: this.calculateQualityScore(searchResults)
        };
    }

    calculateTotalWordCount(searchResults) {
        if (!searchResults.sources) return 0;
        
        return searchResults.sources.reduce((total, source) => {
            return total + (source.data?.content ? source.data.content.split(/\s+/).length : 0);
        }, 0);
    }

    calculateQualityScore(searchResults) {
        const sourceScore = searchResults.sources ? Math.min(searchResults.sources.length / 5, 1) : 0;
        const credibilityScore = searchResults.sources ? 
            searchResults.sources.reduce((sum, s) => sum + (s.credibility?.score || 0.5), 0) / searchResults.sources.length : 0.5;
        const entityScore = searchResults.entities ? Math.min(searchResults.entities.length / 10, 1) : 0;
        
        return ((sourceScore + credibilityScore + entityScore) / 3).toFixed(2);
    }
}

// Export the class
export default ReportGenerator;

console.log('[Report.js] AI Report Generation module loaded successfully');