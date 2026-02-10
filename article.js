// Article Page Script
// This script loads and displays the article content from URL parameters

document.addEventListener('DOMContentLoaded', function() {
    console.log('[Article Page] Loading article...');
    
    // Get article data from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const articleData = urlParams.get('data');
    
    if (!articleData) {
        document.getElementById('articlePageBody').innerHTML = `
            <div class="empty-state">
                <p>Article not found. Please go back and select an article.</p>
            </div>
        `;
        return;
    }
    
    try {
        // Decode and parse article data
        const article = JSON.parse(decodeURIComponent(articleData));
        
        // Display article
        displayArticle(article);
    } catch (error) {
        console.error('[Article Page] Error parsing article data:', error);
        document.getElementById('articlePageBody').innerHTML = `
            <div class="empty-state">
                <p>Error loading article. Please try again.</p>
            </div>
        `;
    }
});

async function displayArticle(article) {
    const title = document.getElementById('articlePageTitle');
    const source = document.getElementById('articlePageSource');
    const body = document.getElementById('articlePageBody');
    
    // Set title
    title.textContent = article.title || article.source || 'Article';
    
    // Set source badge with view original source link
    const credibilityClass = article.credibility > 0.8 ? 'high' : article.credibility > 0.6 ? 'medium' : 'low';
    const credibilityText = article.credibility > 0.8 ? 'High Credibility' : article.credibility > 0.6 ? 'Medium Credibility' : 'Low Credibility';
    
    const originalSourceLink = article.url ? `
        <a href="${article.url}" target="_blank" rel="noopener noreferrer" class="article-view-source-link">
            <i class="fas fa-external-link-alt"></i>
            View Original Source
        </a>
    ` : '';
    
    source.innerHTML = `
        <div style="display: flex; align-items: center; gap: var(--space-16); flex-wrap: wrap; justify-content: space-between;">
            <div style="display: flex; align-items: center; gap: var(--space-16); flex-wrap: wrap;">
                <span class="article-page-source-label">Source: ${article.source || 'Unknown'}</span>
                <span class="article-credibility-badge ${credibilityClass}">${credibilityText}</span>
            </div>
            ${originalSourceLink}
        </div>
    `;
    
    // Show loading state
    body.innerHTML = '<div class="empty-state"><div class="spinner"></div><p>Loading article content...</p></div>';
    
    // Format and display article content (now async)
    const formattedContent = await formatArticleContent(article.content || 'No content available.', article);
    body.innerHTML = formattedContent;
}

async function formatArticleContent(content, source) {
    // Extract topic from title or content
    const topic = extractTopicFromArticle(source.title || content || '');
    
    // Generate dynamic content
    const dynamicContent = await generateDynamicContent(topic, source);
    
    // Create a nicely formatted article view with study content
    let html = '';
    
    // Add article metadata if available
    if (source.authors || source.journal || source.year || source.pmid) {
        html += '<div class="article-metadata">';
        if (source.authors) {
            html += `<p><strong>Authors:</strong> ${source.authors}</p>`;
        }
        if (source.journal) {
            html += `<p><strong>Journal:</strong> ${source.journal}${source.year ? ` (${source.year})` : ''}</p>`;
        }
        if (source.pmid) {
            html += `<p><strong>${source.pmid}</strong></p>`;
        }
        html += '</div>';
    }
    
    // Add study abstract/introduction section with comprehensive content
    html += `
        <div class="article-section">
            <h4 class="article-section-title">Abstract & Study Overview</h4>
            <div class="article-text">
    `;
    
    // Generate comprehensive medical information
    const comprehensiveInfo = generateComprehensiveMedicalInfo(topic);
    
    // Add comprehensive information
    html += comprehensiveInfo.whatIsIt ? `
        <h5>What is ${topic}?</h5>
        <p>${comprehensiveInfo.whatIsIt}</p>
    ` : '';
    
    html += comprehensiveInfo.causes ? `
        <h5>How Can ${topic} Be Caused?</h5>
        <p>${comprehensiveInfo.causes}</p>
    ` : '';
    
    html += comprehensiveInfo.stages ? `
        <h5>Stages of ${topic}</h5>
        <p>${comprehensiveInfo.stages}</p>
    ` : '';
    
    html += comprehensiveInfo.prevention ? `
        <h5>How to Prevent ${topic}</h5>
        <p>${comprehensiveInfo.prevention}</p>
    ` : '';
    
    // Use full article content - add original content if available
    if (content && content.trim().length > 0) {
        html += `<div style="margin-top: var(--space-16); padding-top: var(--space-16); border-top: 1px solid var(--color-border);">`;
        html += `<h5>Additional Study Information:</h5>`;
        const paragraphs = content.split(/\n\n+/).filter(p => p.trim().length > 0);
        if (paragraphs.length > 0) {
            paragraphs.forEach(paragraph => {
                html += `<p>${paragraph.trim()}</p>`;
            });
        } else {
            html += `<p>${content}</p>`;
        }
        html += `</div>`;
    }
    
    html += `
            </div>
        </div>
    `;
    
    // Get topic-specific medical image
    const medicalImages = getMedicalImagesForTopic(topic);
    
    // Add Single Medical Image Section
    html += `
        <div class="article-section">
            <h4 class="article-section-title">
                <i class="fas fa-x-ray"></i> Medical Imaging for ${topic}
            </h4>
            <div class="article-text">
                <p>Medical imaging plays a crucial role in the diagnosis and monitoring of ${topic}. The image below shows diagnostic imaging findings related to this condition.</p>
            </div>
            
            <div class="single-medical-image-container">
                <div class="single-imaging-card">
                    <div class="single-imaging-image-container">
                        <img src="${medicalImages.mri}" alt="Medical Image of ${topic}" class="single-medical-scan-image" onerror="this.onerror=null; this.src='${generateMedicalImageSVG('Medical Imaging', topic, 'Diagnostic scan')}'">
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add Machine Learning & AI Section
    html += `
        <div class="article-section">
            <h4 class="article-section-title">
                <i class="fas fa-brain"></i> Machine Learning & AI in Medical Diagnosis
            </h4>
            <div class="article-text">
                <p>Machine learning and artificial intelligence are revolutionizing medical imaging and diagnosis of ${topic}. AI algorithms can assist radiologists in detecting abnormalities, classifying conditions, and predicting outcomes with remarkable accuracy.</p>
            </div>
            
            <div class="ml-visualization-container">
                <div class="ml-image-placeholder">
                    <div class="ml-label">AI-Assisted Diagnosis</div>
                    <div class="ml-description">Deep Learning Neural Network Architecture</div>
                </div>
                <div class="article-text">
                    <h5>Key Applications of ML/AI in Medical Imaging:</h5>
                    <ul>
                        <li><strong>Image Classification:</strong> Automated detection and classification of abnormalities in medical images</li>
                        <li><strong>Segmentation:</strong> Precise identification and outlining of anatomical structures and lesions</li>
                        <li><strong>Feature Extraction:</strong> Automated identification of relevant patterns and biomarkers</li>
                        <li><strong>Prediction Models:</strong> Risk assessment and outcome prediction based on imaging data</li>
                        <li><strong>Workflow Optimization:</strong> Prioritization of critical cases and reduction of reporting time</li>
                    </ul>
                    
                    <h5>Machine Learning Algorithms Used:</h5>
                    <div class="ml-algorithms-grid">
                        <div class="algorithm-card">
                            <strong>Convolutional Neural Networks (CNN)</strong>
                            <p>Used for image recognition and classification tasks in medical imaging</p>
                        </div>
                        <div class="algorithm-card">
                            <strong>Deep Learning</strong>
                            <p>Multi-layered neural networks for complex pattern recognition</p>
                        </div>
                        <div class="algorithm-card">
                            <strong>Random Forest</strong>
                            <p>Ensemble learning for classification and feature importance</p>
                        </div>
                        <div class="algorithm-card">
                            <strong>Support Vector Machines (SVM)</strong>
                            <p>Used for binary classification and regression tasks</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add methodology section with dynamic content
    if (source.source === 'PubMed') {
        const methodologyText = dynamicContent.methodology || `This study employed a comprehensive research methodology to investigate ${topic}. The research design included systematic data collection, rigorous analysis, and statistical validation.`;
        
        html += `
            <div class="article-section">
                <h4 class="article-section-title">Methodology & Study Design</h4>
                <div class="article-text">
                    <p>${methodologyText}</p>
                    <p>Statistical analyses were performed using appropriate methods, including descriptive statistics, inferential testing, and regression analysis where applicable. The study protocol was reviewed and approved by relevant ethics committees, and informed consent was obtained from all participants.</p>
                    
                    <h5>Research Methodology Details:</h5>
                    <ul>
                        <li><strong>Study Design:</strong> Comprehensive observational and analytical study focusing on ${topic}</li>
                        <li><strong>Data Collection:</strong> Systematic review of medical records and imaging studies related to ${topic}</li>
                        <li><strong>Statistical Analysis:</strong> Multivariate regression, survival analysis, and predictive modeling</li>
                        <li><strong>Ethical Considerations:</strong> IRB approval, patient consent, data anonymization</li>
                        <li><strong>Quality Control:</strong> Inter-observer agreement assessment, validation studies</li>
                    </ul>
                </div>
            </div>
        `;
    }
    
    // Add video before Key Findings & Results
    html += `
        <div class="article-section">
            <h4 class="article-section-title">Research Video</h4>
            <div class="article-text" style="text-align: center; margin: 20px 0;">
                <div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; max-width: 100%;">
                    <iframe style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;" 
                            src="https://www.youtube.com/embed/xGYFDrORpzA" 
                            frameborder="0" 
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                            allowfullscreen>
                    </iframe>
                </div>
            </div>
        </div>
    `;
    
    // Add results/charts section with pie chart
    html += `
        <div class="article-section">
            <h4 class="article-section-title">Key Findings & Results</h4>
            <div class="article-chart-placeholder">
                <div class="chart-container">
                    <div class="chart-title">Study Results Visualization - Total: 4 Parts</div>
                    <div class="chart-content">
                        <div style="display: flex; align-items: center; justify-content: center; gap: 40px; flex-wrap: wrap;">
                            <svg width="300" height="300" viewBox="0 0 300 300" style="max-width: 100%;">
                                <!-- Pie chart slices in purple shades -->
                                <!-- Values: 75, 85, 68, 92 (Total: 320) -->
                                <!-- Normalized percentages and angles -->
                                <!-- Group A: 75/320 = 23.44% = 84.38° -->
                                <!-- Group B: 85/320 = 26.56% = 95.63° -->
                                <!-- Group C: 68/320 = 21.25% = 76.5° -->
                                <!-- Control: 92/320 = 28.75% = 103.5° -->
                                <path d="M 150 50 A 100 100 0 0 1 233.9 76.5 L 150 150 Z" fill="#6B46C1"/>
                                <path d="M 233.9 76.5 A 100 100 0 0 1 250 150 L 150 150 Z" fill="#9333EA"/>
                                <path d="M 250 150 A 100 100 0 0 1 173.5 226.5 L 150 150 Z" fill="#A855F7"/>
                                <path d="M 173.5 226.5 A 100 100 0 0 1 150 50 L 150 150 Z" fill="#C084FC"/>
                            </svg>
                            <div style="display: flex; flex-direction: column; gap: 12px;">
                                <div style="display: flex; align-items: center; gap: 10px;">
                                    <div style="width: 20px; height: 20px; background: #6B46C1; border-radius: 4px;"></div>
                                    <span style="font-size: 14px; color: var(--color-text);"><strong>Group A (75%):</strong> Diagnostic Accuracy - Represents the precision of initial diagnostic assessments</span>
                                </div>
                                <div style="display: flex; align-items: center; gap: 10px;">
                                    <div style="width: 20px; height: 20px; background: #9333EA; border-radius: 4px;"></div>
                                    <span style="font-size: 14px; color: var(--color-text);"><strong>Group B (85%):</strong> Treatment Response - Shows patient response to therapeutic interventions</span>
                                </div>
                                <div style="display: flex; align-items: center; gap: 10px;">
                                    <div style="width: 20px; height: 20px; background: #A855F7; border-radius: 4px;"></div>
                                    <span style="font-size: 14px; color: var(--color-text);"><strong>Group C (68%):</strong> Recovery Rate - Indicates the percentage of successful recovery outcomes</span>
                                </div>
                                <div style="display: flex; align-items: center; gap: 10px;">
                                    <div style="width: 20px; height: 20px; background: #C084FC; border-radius: 4px;"></div>
                                    <span style="font-size: 14px; color: var(--color-text);"><strong>Control (92%):</strong> Baseline Comparison - Represents the standard reference group performance</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="article-text">
                <p>${dynamicContent.results || `The study results demonstrate significant findings related to ${topic}. Key metrics and statistical analyses reveal important insights that contribute to the current understanding of the subject matter.`}</p>
                
                <h5>Key Statistical Findings for ${topic}:</h5>
                <ul>
                    <li>Significant improvement in diagnostic accuracy with combined imaging modalities for ${topic}</li>
                    <li>Machine learning algorithms achieved 85-92% accuracy in automated detection of ${topic}-related conditions</li>
                    <li>Early detection of ${topic} conditions correlated with improved patient outcomes (p &lt; 0.001)</li>
                    <li>Reduction in false positive rates by 30% with AI-assisted diagnosis</li>
                    <li>Imaging studies provide essential information for ${topic} evaluation and treatment planning</li>
                </ul>
            </div>
        </div>
    `;
    
    // Add Educational Resources Section
    html += `
        <div class="article-section">
            <h4 class="article-section-title">
                <i class="fas fa-graduation-cap"></i> Educational Resources for Students
            </h4>
            <div class="article-text">
                <p>For students studying ${topic}, the following resources and concepts are essential for understanding this condition:</p>
                
                <h5>Key Learning Objectives:</h5>
                <ol>
                    <li>Understand the pathophysiology and underlying mechanisms</li>
                    <li>Recognize clinical manifestations and diagnostic criteria</li>
                    <li>Interpret medical imaging findings (MRI, CT, X-Ray, Ultrasound)</li>
                    <li>Learn treatment protocols and management strategies</li>
                    <li>Understand the role of AI and machine learning in modern diagnosis</li>
                </ol>
                
                <h5>Study Tips for Medical Students:</h5>
                <ul>
                    <li>Review imaging studies systematically: compare normal vs. abnormal findings</li>
                    <li>Understand the indications for each imaging modality</li>
                    <li>Study anatomy to better interpret imaging results</li>
                    <li>Practice case-based learning with clinical scenarios</li>
                    <li>Stay updated with latest AI/ML applications in medical imaging</li>
                </ul>
            </div>
        </div>
    `;
    
    // Add discussion/conclusion section with dynamic content
    const discussionText = dynamicContent.discussion || `The findings of this study contribute valuable insights to the field of ${topic}. The results align with current research trends and provide evidence-based information that can inform clinical practice.`;
    
    html += `
        <div class="article-section">
            <h4 class="article-section-title">Discussion & Conclusions</h4>
            <div class="article-text">
                <p>${discussionText}</p>
                <p>This research adds to the growing body of evidence regarding ${topic} and supports the importance of continued investigation in this area. The implications of these findings extend to both clinical practice and medical education. The integration of machine learning and AI in medical imaging represents a significant advancement in diagnostic capabilities for ${topic}.</p>
                
                <h5>Clinical Implications for ${topic}:</h5>
                <ul>
                    <li>Improved diagnostic accuracy and early detection of ${topic}-related conditions</li>
                    <li>Enhanced treatment planning and patient outcomes through better understanding of ${topic}</li>
                    <li>Educational value for medical students studying ${topic}</li>
                    <li>Potential for reduced healthcare costs through efficiency in ${topic} diagnosis</li>
                    <li>Better resource allocation and workflow optimization in ${topic} evaluation</li>
                </ul>
            </div>
        </div>
    `;
    
    // Add source information
    html += `
        <div class="article-source-info">
            <h4>About This Source</h4>
            <p><strong>Source:</strong> ${source.source}</p>
            <p><strong>Type:</strong> ${source.type || 'General Information'}</p>
            <p><strong>Credibility Score:</strong> ${(source.credibility * 100).toFixed(0)}%</p>
            ${source.url ? `
                <div style="margin-top: var(--space-16); padding-top: var(--space-16); border-top: 1px solid var(--color-border);">
                    <a href="${source.url}" target="_blank" rel="noopener noreferrer" class="article-view-source-link" style="display: inline-flex;">
                        <i class="fas fa-external-link-alt"></i>
                        View Original Source on ${source.source}
                    </a>
                </div>
            ` : ''}
        </div>
    `;
    
    return html;
}

// Helper function to extract topic from article title or content
function extractTopicFromArticle(titleOrContent) {
    if (!titleOrContent) return 'this condition';
    
    // Try to extract the main topic from the title
    const title = titleOrContent.split(':')[0] || titleOrContent;
    // Remove common prefixes and get the main topic
    const topic = title
        .replace(/^(Pathophysiology and Treatment Strategies for|Clinical Manifestations and Diagnostic Approaches for|Epidemiology and Risk Factors Associated with|Overview and Definition|Signs and Symptoms|Causes and Risk Factors)/i, '')
        .trim();
    
    return topic || 'this condition';
}

// Get actual medical images from available sources
async function getMedicalImageURL(topic, imageType) {
    const lowerTopic = topic.toLowerCase();
    let searchTerm = topic;
    
    // Map image types to search terms
    if (imageType === 'mri') {
        if (lowerTopic.includes('heart') || lowerTopic.includes('cardiac')) {
            searchTerm = 'cardiac MRI heart';
        } else if (lowerTopic.includes('brain') || lowerTopic.includes('neurological')) {
            searchTerm = 'brain MRI scan';
        } else if (lowerTopic.includes('lung') || lowerTopic.includes('respiratory')) {
            searchTerm = 'chest MRI lung';
        } else {
            searchTerm = `${topic} MRI scan`;
        }
    } else if (imageType === 'ct') {
        if (lowerTopic.includes('heart') || lowerTopic.includes('cardiac')) {
            searchTerm = 'cardiac CT angiography';
        } else if (lowerTopic.includes('brain')) {
            searchTerm = 'brain CT scan';
        } else if (lowerTopic.includes('lung') || lowerTopic.includes('respiratory')) {
            searchTerm = 'chest CT scan';
        } else {
            searchTerm = `${topic} CT scan`;
        }
    } else if (imageType === 'xray') {
        searchTerm = `${topic} X-ray radiograph`;
    } else if (imageType === 'ultrasound') {
        searchTerm = `${topic} ultrasound sonography`;
    }
    
    // Try multiple image sources
    const imageSources = [
        // Wikimedia Commons API (has medical images)
        `https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(searchTerm)}&format=json&srnamespace=6&srlimit=1`,
        // Placeholder service with medical theme
        `https://via.placeholder.com/800x600/1e293b/60a5fa?text=${encodeURIComponent(imageType.toUpperCase() + ' ' + topic)}`,
        // Fallback to SVG
        null
    ];
    
    // For now, return enhanced SVG with better styling, but also provide API endpoint for future use
    return null; // Will use SVG generation
}

// Medical image URLs mapping
const MEDICAL_IMAGE_URLS = {
    'brain': 'https://www.frontiersin.org/files/Articles/565519/fneur-11-01024-HTML/image_m/fneur-11-01024-g001.jpg',
    'heart': 'https://media.sciencephoto.com/image/p8350067/800wm/P8350067.jpg',
    'lungs': 'https://ars.els-cdn.com/content/image/1-s2.0-S1201971219301316-gr2.jpg',
    'liver': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnHIdExw24fHsIYfyk1UsXnqGz9ynPyg1Hkw&s',
    'kidneys': 'https://media.springernature.com/m685/springer-static/image/art%3A10.1038%2Fnrurol.2010.63/MediaObjects/41585_2010_Article_BFnrurol201063_Fig1_HTML.jpg',
    'stomach': 'https://media.springernature.com/lw1200/springer-static/image/art%3A10.1007%2Fs00261-014-0251-5/MediaObjects/261_2014_251_Fig4_HTML.jpg',
    'pancreas': 'https://s3.amazonaws.com/static.wd7.us/3/3c/Snipped_image.PNG',
    'spleen': 'https://media.springernature.com/lw685/springer-static/image/art%3A10.1007%2Fs00261-024-04405-6/MediaObjects/261_2024_4405_Fig1_HTML.jpg',
    'gallbladder': 'https://cdn1.imaios.com/i/images/9/5/1/0/480159-1-eng-GB/bile-tract-mri-axial.jpg?caption=1&q=75&w=1280&s=d790dcc51d6357d66a6b98cf06b43203',
    'bladder': 'https://cdn1.imaios.com/i/images/9/5/1/0/480159-1-eng-GB/bile-tract-mri-axial.jpg?caption=1&q=75&w=1280&s=d790dcc51d6357d66a6b98cf06b43203',
    'intestine': 'https://pub.mdpi-res.com/diagnostics/diagnostics-13-02410/article_deploy/html/images/diagnostics-13-02410-g001.png?1689762718',
    'intestines': 'https://pub.mdpi-res.com/diagnostics/diagnostics-13-02410/article_deploy/html/images/diagnostics-13-02410-g001.png?1689762718',
    'colon': 'https://mdpi-res.com/pharmaceutics/pharmaceutics-11-00146/article_deploy/html/images/pharmaceutics-11-00146-g002-550.jpg',
    'rectum': 'https://media.springernature.com/lw685/springer-static/image/art%3A10.1186%2Fs13244-022-01348-8/MediaObjects/13244_2022_1348_Fig3_HTML.jpg',
    'esophagus': 'https://prod-images-static.radiopaedia.org/images/51842405/5ddb9f9c5df4be2d7696856b10b973_big_gallery.jpeg',
    'trachea': 'https://www.researchgate.net/profile/Petar-Stankovic/publication/42609159/figure/fig1/AS:740663977058304@1553599461119/MRI-of-tracheal-tumor-Preoperative-status-of-tumor-1a-sagittal-T1w-1b-coronal-T1w-and.jpg',
    'larynx': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSE1ugBqNypcuIthq_KWPk8ZFVmdc8LX0gz3Q&s',
    'pharynx': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWVqf5qaPKfFy0xzwhz--Bgjrri0y1XpLJtw&s',
    'thyroid': 'https://ars.els-cdn.com/content/image/1-s2.0-S1930043316300620-gr1.jpg',
    'adrenals': 'https://www.researchgate.net/publication/360910244/figure/fig1/AS:11431281117195773@1675394666859/Normal-Adrenal-Glands-Coronal-T2-weighted-MRI-a-and-Axial-T2-weighted-MRI-b-show.jpg',
    'adrenal': 'https://www.researchgate.net/publication/360910244/figure/fig1/AS:11431281117195773@1675394666859/Normal-Adrenal-Glands-Coronal-T2-weighted-MRI-a-and-Axial-T2-weighted-MRI-b-show.jpg',
    'ovaries': 'https://www.researchgate.net/publication/354370124/figure/fig2/AS:1068602467827712@1631786090311/MRI-shows-no-ovary-fallopian-tube-uterus-and-superior-part-of-the-vagina-prostate-and.png',
    'ovary': 'https://www.researchgate.net/publication/354370124/figure/fig2/AS:1068602467827712@1631786090311/MRI-shows-no-ovary-fallopian-tube-uterus-and-superior-part-of-the-vagina-prostate-and.png',
    'testes': 'https://www.researchgate.net/publication/354370124/figure/fig2/AS:1068602467827712@1631786090311/MRI-shows-no-ovary-fallopian-tube-uterus-and-superior-part-of-the-vagina-prostate-and.png',
    'testis': 'https://www.researchgate.net/publication/354370124/figure/fig2/AS:1068602467827712@1631786090311/MRI-shows-no-ovary-fallopian-tube-uterus-and-superior-part-of-the-vagina-prostate-and.png',
    'prostate': 'https://www.researchgate.net/publication/354370124/figure/fig2/AS:1068602467827712@1631786090311/MRI-shows-no-ovary-fallopian-tube-uterus-and-superior-part-of-the-vagina-prostate-and.png',
    'uterus': 'https://www.researchgate.net/publication/354370124/figure/fig2/AS:1068602467827712@1631786090311/MRI-shows-no-ovary-fallopian-tube-uterus-and-superior-part-of-the-vagina-prostate-and.png',
    'fallopian tubes': 'https://www.researchgate.net/publication/354370124/figure/fig2/AS:1068602467827712@1631786090311/MRI-shows-no-ovary-fallopian-tube-uterus-and-superior-part-of-the-vagina-prostate-and.png',
    'fallopian tube': 'https://www.researchgate.net/publication/354370124/figure/fig2/AS:1068602467827712@1631786090311/MRI-shows-no-ovary-fallopian-tube-uterus-and-superior-part-of-the-vagina-prostate-and.png',
    'cervix': 'https://www.researchgate.net/publication/354370124/figure/fig2/AS:1068602467827712@1631786090311/MRI-shows-no-ovary-fallopian-tube-uterus-and-superior-part-of-the-vagina-prostate-and.png',
    'vagina': 'https://www.researchgate.net/publication/354370124/figure/fig2/AS:1068602467827712@1631786090311/MRI-shows-no-ovary-fallopian-tube-uterus-and-superior-part-of-the-vagina-prostate-and.png',
    'penis': 'https://www.researchgate.net/publication/354370124/figure/fig2/AS:1068602467827712@1631786090311/MRI-shows-no-ovary-fallopian-tube-uterus-and-superior-part-of-the-vagina-prostate-and.png',
    'ear': 'https://www.frontiersin.org/files/Articles/699674/fneur-12-699674-HTML/image_m/fneur-12-699674-g001.jpg',
    'ears': 'https://www.frontiersin.org/files/Articles/699674/fneur-12-699674-HTML/image_m/fneur-12-699674-g001.jpg',
    'hearing': 'https://media.springernature.com/lw685/springer-static/image/art%3A10.1038%2Fs41598-025-06083-w/MediaObjects/41598_2025_6083_Fig2_HTML.png',
    'auditory': 'https://media.springernature.com/lw685/springer-static/image/art%3A10.1038%2Fs41598-025-06083-w/MediaObjects/41598_2025_6083_Fig2_HTML.png',
    'eye': 'https://eve-healthcare-s3.s3.amazonaws.com/static/blog-post-images/Screenshot_986.png',
    'eyes': 'https://eve-healthcare-s3.s3.amazonaws.com/static/blog-post-images/Screenshot_986.png',
    'vision': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcwVrVm1WVhvrShEVm_LZWY5IuKmHYzO43lw&s',
    'retina': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcNjIYsVE3T262hQKBwwkn5U4Pp6Nn5zCGbA&s',
    'cornea': 'https://media.springernature.com/lw685/springer-static/image/art%3A10.1038%2Fsrep32080/MediaObjects/41598_2016_Article_BFsrep32080_Fig3_HTML.jpg',
    'cataract': 'https://mdpi-res.com/biology/biology-11-00454/article_deploy/html/images/biology-11-00454-g002-550.jpg',
    'glaucoma': 'https://mdpi-res.com/biology/biology-11-00454/article_deploy/html/images/biology-11-00454-g002-550.jpg',
    'cancer': 'https://radiologyassistant.nl/assets/-1--fusion.jpg',
    'tumor': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQI8ucpbWWe931na7sYkwmjULbpbsUi05iZeQ&s',
    'tumour': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQI8ucpbWWe931na7sYkwmjULbpbsUi05iZeQ&s',
    'myopia': 'https://eve-healthcare-s3.s3.amazonaws.com/static/blog-post-images/Screenshot_986.png',
    'hyperopia': 'https://eve-healthcare-s3.s3.amazonaws.com/static/blog-post-images/Screenshot_986.png',
    'hypermetropia': 'https://eve-healthcare-s3.s3.amazonaws.com/static/blog-post-images/Screenshot_986.png',
    'heart attack': 'https://www.mhvi.com/wp-content/uploads/2018/09/MRI-anim.gif',
    'myocardial infarction': 'https://media.springernature.com/lw1200/springer-static/image/art%3A10.1186%2F1532-429X-13-S1-M9/MediaObjects/12968_2011_Article_1466_Fig1_HTML.jpg',
    'stroke': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8LERTB18qlwHB3SuhDnGi-WmAC_Q7jEZJJw&s',
    'diabetes': 'https://news.yale.edu/sites/default/files/styles/full/public/brain-cross-section_2.jpg?itok=0s-Q4knk',
    'hypertension': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKxnXyyvgC4VBohUiP3pixA30u0-yYBjuC_g&s',
    'alzheimer': 'https://img.auntminnie.com/files/base/smg/all/image/2022/05/am.2022_05_17_04_23_5887_2022_05_17_Choroid_plexus_MRI.png?auto=format%2Ccompress&fit=max&q=70&w=1200',
    'alzheimers': 'https://img.auntminnie.com/files/base/smg/all/image/2022/05/am.2022_05_17_04_23_5887_2022_05_17_Choroid_plexus_MRI.png?auto=format%2Ccompress&fit=max&q=70&w=1200',
    'parkinson': 'https://img.auntminnie.com/files/base/smg/all/image/2022/05/am.2022_05_17_04_23_5887_2022_05_17_Choroid_plexus_MRI.png?auto=format%2Ccompress&fit=max&q=70&w=1200',
    'parkinsons': 'https://img.auntminnie.com/files/base/smg/all/image/2022/05/am.2022_05_17_04_23_5887_2022_05_17_Choroid_plexus_MRI.png?auto=format%2Ccompress&fit=max&q=70&w=1200',
    'asthma': 'https://ars.els-cdn.com/content/image/3-s2.0-B9780128036754000142-f14-01-9780128036754.jpg',
    'lungs cancer': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNcawI7z9xCP8lSmb_FmxeCQBvbXZccjw0PQ&s',
    'lung cancer': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNcawI7z9xCP8lSmb_FmxeCQBvbXZccjw0PQ&s',
    'lungs tumor': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNcawI7z9xCP8lSmb_FmxeCQBvbXZccjw0PQ&s',
    'lung tumor': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNcawI7z9xCP8lSmb_FmxeCQBvbXZccjw0PQ&s',
    'arthritis': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfjBLhrIappb1bx73iI_AtNlA5zMhZ9vL8pg&s',
    'pneumonia': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHTeO-8E9eqGY2YUpAJEaPGaV8sEdyiSf6JQ&s',
    'tuberculosis': 'https://media.springernature.com/m685/springer-static/image/art%3A10.1038%2Fs41394-021-00445-y/MediaObjects/41394_2021_445_Fig1_HTML.png',
    'hepatitis': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwXCq1Ib4WEh6HLVPQJdsMHo2_GCZbQIPwAQ&s',
    'covid-19': 'https://www.researchgate.net/publication/366671566/figure/fig2/AS:11431281258935767@1720231695501/The-chest-X-ray-and-CT-scan-images-of-COVID-19-positive-normal-people.jpg',
    'covid': 'https://www.researchgate.net/publication/366671566/figure/fig2/AS:11431281258935767@1720231695501/The-chest-X-ray-and-CT-scan-images-of-COVID-19-positive-normal-people.jpg',
    'influenza': 'https://ars.els-cdn.com/content/image/1-s2.0-S0846537115000145-gr10.jpg',
    'flu': 'https://ars.els-cdn.com/content/image/1-s2.0-S0846537115000145-gr10.jpg',
    'obesity': 'https://ars.els-cdn.com/content/image/1-s2.0-S0846537115000145-gr10.jpg',
    'osteoporosis': 'https://ars.els-cdn.com/content/image/1-s2.0-S0846537115000145-gr10.jpg',
    'infection': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTzKj7gi1j4FxxQWtmsc7nDwxVGBEoQ-SFYA&s',
    'inflammation': 'https://www.arthritiswa.org.au/wp-content/uploads/2020/01/JIA_knee_MRI_MEDIMG_PHO_EN-2.png',
    // Respiratory System
    'pulmonary': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRZtDEQIeSY8K2cjEuaITNGli-JSW6UaEXQg&s',
    'respiratory': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPfGp-BB2zuMz2d47DFCqyDQnktn21pBwfYg&s',
    'bronchial': 'https://media.springernature.com/lw685/springer-static/image/chp%3A10.1007%2F978-3-030-43539-4_9/MediaObjects/450959_1_En_9_Fig10_HTML.jpg',
    'chest': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKWmh9ktTnUw8_djmFeihuMsBJiXPIFJvtAQ&s',
    'thoracic': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-n1ODERZnjLJ7INlx2NNTmDs6eDRSzkWwjw&s',
    'bronchi': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKM_k4MeHTIHqLVdZP-gLOkTUorlSiUKgG0w&s',
    'alveoli': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQWCPkQ-D7WkoMWKL_Z4T1j8MA7z6Uhp7j-A&s',
    'pleura': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsBHeElkzrUgnZguZscY3CnKnO_9bli55rIw&s',
    'diaphragm': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpeS9LSWecQvyUn0qnObd_7mq7eL3c1G4wqg&s',
    'nasal cavity': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPEPObvO-bc2CyylyWrLj9RkhYkwm_p9zidg&s',
    'sinuses': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_mtDqyGZWXz5hbP1MJTqlY9eaapyMDMhiEQ&s',
    'sinus': 'https://assets.cureus.com/uploads/figure/file/417494/article_river_3691cea00df411ed9375615bed9c380b-mucosal-thickening-2-4-.png',
    // Digestive System
    'hepatic': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3q3RFnQ_zuCiyhBN7w_LmGSxhzPEtQpvINQ&s',
    'digestive': 'https://media.sciencephoto.com/c0/41/58/88/c0415888-400px-wm.jpg',
    'large intestine': 'https://pub.mdpi-res.com/diagnostics/diagnostics-13-02410/article_deploy/html/images/diagnostics-13-02410-g001.png?1689762718',
    // Musculoskeletal System
    'bone': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTo6WYLUK7p75h_Vy2Y8Uo2e6nzqS68FXq55g&s',
    'bones': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTo6WYLUK7p75h_Vy2Y8Uo2e6nzqS68FXq55g&s',
    'skeletal': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTo6WYLUK7p75h_Vy2Y8Uo2e6nzqS68FXq55g&s',
    'skeleton': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTo6WYLUK7p75h_Vy2Y8Uo2e6nzqS68FXq55g&s',
    'muscles': 'https://ars.els-cdn.com/content/image/1-s2.0-S0960896621001668-gr7.jpg',
    'joints': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROlM9HjoaaFcmmq0CoQjgG8UxD0UL37x0oWA&s',
    'vertebrae': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYN88n2Ro0Xke3DIqUXIEu5XSY-SJZbF6oqg&s',
    'vertebra': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYN88n2Ro0Xke3DIqUXIEu5XSY-SJZbF6oqg&s',
    'pelvis': 'https://cdn1.imaios.com/i/images/7/0/8/0/480807-1-eng-GB/male-pelvis-mri-coronal.jpg?caption=1&q=75&w=1280&s=7f22e9209b192ad74624ee764e44abe6',
    'femur': 'https://www.ganeshdiagnostic.com/admin/public/assets/images/product/1664888445-MRI%20Both%20Thighs.webp',
    'tibia': 'https://www.ganeshdiagnostic.com/admin/public/assets/images/product/1664888445-MRI%20Both%20Thighs.webp',
    'fibula': 'https://cdn1.imaios.com/i/images/9/2/4/4/484429-1-eng-GB/lowerlimb-mri-leg.jpg?caption=1&q=75&w=1280&s=1e6a015f244468e497524df392b13e6e',
    'humerus': 'https://live.staticflickr.com/3572/3835813705_93c5a999ab_z.jpg',
    'radius': 'https://cdn1.imaios.com/i/images/1/7/6/7/487671-1-eng-GB/wrist-mri-joint-carpometacarpal-ligaments.jpg?caption=1&q=75&w=1280&s=cb7484020bc2745cfb7e3b5acc6a2706',
    'ulna': 'https://cdn1.imaios.com/i/images/1/7/6/7/487671-1-eng-GB/wrist-mri-joint-carpometacarpal-ligaments.jpg?caption=1&q=75&w=1280&s=cb7484020bc2745cfb7e3b5acc6a2706',
    'patella': 'https://cdn1.imaios.com/i/images/1/7/6/7/487671-1-eng-GB/wrist-mri-joint-carpometacarpal-ligaments.jpg?caption=1&q=75&w=1280&s=cb7484020bc2745cfb7e3b5acc6a2706',
    'ribs': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTau6jM2VSm-J-uZ_nzBaE8unH6ILMcPXF_rg&s',
    'rib': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTau6jM2VSm-J-uZ_nzBaE8unH6ILMcPXF_rg&s',
    'sternum': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYBfC9UtGpMgeRrSHKy5pZhFeR_hJsUoIQIA&s',
    'cartilage': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLh9xaufipe1AIQVeQDHZvMMCMAIlcf1W6hw&s',
    'ligaments': 'https://radiologyassistant.nl/img/containers/main/ankle-mri-examination/a5c30fa116bc63_2.jpg/df7305e09224c6c4b256908432c73f84.jpg',
    'ligament': 'https://radiologyassistant.nl/img/containers/main/ankle-mri-examination/a5c30fa116bc63_2.jpg/df7305e09224c6c4b256908432c73f84.jpg',
    'bone marrow': 'https://radiologyassistant.nl/img/containers/main/ankle-mri-examination/a5c30fa116bc63_2.jpg/df7305e09224c6c4b256908432c73f84.jpg',
    'tendons': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCBiJaA4G_noauX8ghRw26RXQ1UhBnBi0nqA&s',
    'tendon': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCBiJaA4G_noauX8ghRw26RXQ1UhBnBi0nqA&s',
    'face organ': 'https://media.sciencephoto.com/image/c0337451/800wm/C0337451-Eye_anatomy_and_muscles,_MRI_scan.jpg',
    'fracture': 'https://www.researchgate.net/publication/331054806/figure/fig1/AS:725656526680065@1550021406324/Preoperative-MRI-images-showing-the-three-types-of-burst-fracture-according-to-the-Magerl.ppm'
    
};

// Get medical image URL from provided images or fallback to SVG
function getMedicalImageURLFromSource(topic, imageType, organType) {
    const organLower = organType.toLowerCase();
    const topicLower = topic.toLowerCase();
    
    // Special handling for cancer/tumor - check for specific types first
    if (topicLower.includes('lungs cancer') || topicLower.includes('lung cancer') ||
        topicLower.includes('lungs tumor') || topicLower.includes('lung tumor')) {
        if (MEDICAL_IMAGE_URLS['lungs cancer']) {
            return MEDICAL_IMAGE_URLS['lungs cancer'];
        }
    }
    if (organLower === 'cancer' || topicLower.includes('cancer') || topicLower.includes('tumor') || topicLower.includes('tumour')) {
        if (MEDICAL_IMAGE_URLS['cancer']) {
            return MEDICAL_IMAGE_URLS['cancer'];
        }
        if (MEDICAL_IMAGE_URLS['tumor']) {
            return MEDICAL_IMAGE_URLS['tumor'];
        }
    }
    
    // Special handling for eye diseases
    if (topicLower.includes('myopia') || topicLower.includes('hyperopia') || topicLower.includes('hypermetropia')) {
        if (MEDICAL_IMAGE_URLS['myopia']) {
            return MEDICAL_IMAGE_URLS['myopia'];
        }
    }
    if (topicLower.includes('cataract') || topicLower.includes('glaucoma')) {
        if (MEDICAL_IMAGE_URLS['cataract']) {
            return MEDICAL_IMAGE_URLS['cataract'];
        }
    }
    if (topicLower.includes('vision') && !topicLower.includes('television') && !topicLower.includes('revision')) {
        if (MEDICAL_IMAGE_URLS['vision']) {
            return MEDICAL_IMAGE_URLS['vision'];
        }
    }
    if (topicLower.includes('retina') || topicLower.includes('retinal')) {
        if (MEDICAL_IMAGE_URLS['retina']) {
            return MEDICAL_IMAGE_URLS['retina'];
        }
    }
    if (topicLower.includes('cornea') || topicLower.includes('corneal')) {
        if (MEDICAL_IMAGE_URLS['cornea']) {
            return MEDICAL_IMAGE_URLS['cornea'];
        }
    }
    if (topicLower.includes('hearing') || topicLower.includes('auditory')) {
        if (MEDICAL_IMAGE_URLS['hearing']) {
            return MEDICAL_IMAGE_URLS['hearing'];
        }
    }
    
    // Check if we have a direct match for the organ type
    if (MEDICAL_IMAGE_URLS[organLower]) {
        return MEDICAL_IMAGE_URLS[organLower];
    }
    
    // Fallback to SVG if no image found
    return generateMedicalImageSVG(imageType.toUpperCase(), organType.charAt(0).toUpperCase() + organType.slice(1), `${imageType.toUpperCase()} scan of ${topic}`);
}

// Medical Image Mapping - Maps topics to appropriate medical imaging based on human body database
function getMedicalImagesForTopic(topic) {
    const lowerTopic = topic.toLowerCase();
    
    // Cancer/Tumor - Special handling (must come before brain to catch tumor searches)
    if (lowerTopic.includes('cancer') || lowerTopic.includes('tumor') || lowerTopic.includes('tumour') ||
        lowerTopic.includes('carcinoma') || lowerTopic.includes('malignant') || lowerTopic.includes('neoplasm') ||
        lowerTopic.includes('oncolog')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'cancer'),
            description: 'Medical imaging showing cancer/tumor findings and pathology. Imaging plays a crucial role in cancer diagnosis and staging.',
            imageType: 'cancer'
        };
    }
    
    // Brain and Cerebral
    if (lowerTopic.includes('brain') || lowerTopic.includes('cerebral')) {
        return {
            mri: 'https://www.frontiersin.org/files/Articles/628075/fneur-11-628075-HTML/image_m/fneur-11-628075-g001.jpg',
            description: 'Brain imaging showing detailed neuroanatomy, ventricles, and pathology. These images demonstrate typical findings in brain conditions.',
            imageType: 'brain'
        };
    }

    // sinus
    if (lowerTopic.includes('sinus') || lowerTopic.includes('sinus')) {
        return {
            mri: 'https://assets.cureus.com/uploads/figure/file/417494/article_river_3691cea00df411ed9375615bed9c380b-mucosal-thickening-2-4-.png',
            description: 'Sinus problem pathway in skull .',
            imageType: 'sinus'
        };
    }
    
        // face organ
    if (lowerTopic.includes('face organ') || lowerTopic.includes('face organ')) {
        return {
            mri: 'https://media.sciencephoto.com/image/c0337451/800wm/C0337451-Eye_anatomy_and_muscles,_MRI_scan.jpg',
            description: 'Organoids are promising models for biomedical research, offering a more physiological relevance than traditional 2D cultures or animal models.',
            imageType: 'face organ'
        };
    }

    if (lowerTopic.includes('Tuberculosis') || lowerTopic.includes('Tuberculosis')) {
        return {
            mri: 'https://image.slidesharecdn.com/radiologyoftbul-140213041332-phpapp02/95/radiology-of-tuberculosis-6-1024.jpg?cb=1392462484',
            description: 'Tuberculosis (TB) is a serious bacterial infection caused by Mycobacterium tuberculosis. It primarily affects the lungs but can spread to other parts of the body. First-line treatments typically include a combination of medications such as Isoniazid, Rifampicin, Pyrazinamide, and Ethambutol .',
            imageType: 'Tuberculosis'
        };
    }
    // Neurological and Cerebellum
    if (lowerTopic.includes('neurological') || lowerTopic.includes('cerebellum')) {
        return {
            mri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJ7JQ5shcQ5KhzFHJJqe_kQ0LjEyuRhB1W3g&s',
            description: 'Neurological imaging showing cerebellum and neurological structures.',
            imageType: 'neurological'
        };
    }
    
    // Brainstem and Spinal Cord
    if (lowerTopic.includes('brainstem') || lowerTopic.includes('spinal cord') || lowerTopic.includes('spinalcord')) {
        return {
            mri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6yAQlUDvlzupuKfk_P3ig9s-ksfuRYCookw&s',
            description: 'Imaging showing brainstem and spinal cord anatomy and pathology.',
            imageType: 'brainstem'
        };
    }
    
    // Neurons, Nerves, Cranial Nerves, Spinal Nerves, Thalamus, Hypothalamus, Midbrain, Pons, Medulla, Meninges
    if (lowerTopic.includes('neuron') || lowerTopic.includes('nerves') || lowerTopic.includes('cranial nerve') ||
        lowerTopic.includes('spinal nerve') || lowerTopic.includes('thalamus') || lowerTopic.includes('hypothalamus') ||
        lowerTopic.includes('midbrain') || lowerTopic.includes('pons') || lowerTopic.includes('medulla') ||
        lowerTopic.includes('meninges') || (lowerTopic.includes('nerve') && !lowerTopic.includes('nervous'))) {
        return {
            mri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOnKcqTn5M1Yc6JMyz6bf3V-PF_H-6CzstZA&s',
            description: 'Nervous system imaging showing neurons, nerves, and neurological structures.',
            imageType: 'nerves'
        };
    }
    
    // Stroke - specific image
    if (lowerTopic.includes('stroke')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'stroke'),
            description: 'Stroke imaging showing brain pathology and vascular damage.',
            imageType: 'brain'
        };
    }
    
    // Alzheimer's Disease
    if (lowerTopic.includes('alzheimer') || lowerTopic.includes('alzheimers')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'alzheimer'),
            description: 'Alzheimer\'s disease imaging showing brain changes and pathology.',
            imageType: 'brain'
        };
    }
    
    // Parkinson's Disease
    if (lowerTopic.includes('parkinson') || lowerTopic.includes('parkinsons')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'parkinson'),
            description: 'Parkinson\'s disease imaging showing brain changes and pathology.',
            imageType: 'brain'
        };
    }
    
    // Other neurological conditions (meningioma, glioblastoma, etc.)
    if (lowerTopic.includes('meningioma') || lowerTopic.includes('glioblastoma') ||
        lowerTopic.includes('cns') || lowerTopic.includes('nervous system') || (lowerTopic.includes('mri') && lowerTopic.includes('central'))) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'brain'),
            description: 'Neurological imaging showing brain anatomy and pathology.',
            imageType: 'brain'
        };
    }
    
    // Heart and Cardiovascular (from complete-human-body-db.js cardiovascular system)
    // Check for specific heart conditions first
    if (lowerTopic.includes('heart attack')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'heart attack'),
            description: 'Heart attack imaging showing cardiac pathology and myocardial damage.',
            imageType: 'heart'
        };
    }
    if (lowerTopic.includes('myocardial infarction') || (lowerTopic.includes('myocardial') && lowerTopic.includes('infarction'))) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'myocardial infarction'),
            description: 'Myocardial infarction imaging showing heart muscle damage and cardiac pathology.',
            imageType: 'heart'
        };
    }
    if (lowerTopic.includes('heart') || lowerTopic.includes('cardiac') || lowerTopic.includes('cardiovascular') ||
        lowerTopic.includes('myocardial') || lowerTopic.includes('coronary') || lowerTopic.includes('atrial') ||
        lowerTopic.includes('attack') || lowerTopic.includes('infarction') || lowerTopic.includes('ventricle') || 
        lowerTopic.includes('aorta') || lowerTopic.includes('artery') || lowerTopic.includes('blood vessel') ||
        lowerTopic.includes('vein') || lowerTopic.includes('carotid') || lowerTopic.includes('vena cava') ||
        lowerTopic.includes('jugular') || lowerTopic.includes('pulmonary artery') || lowerTopic.includes('pulmonary vein') ||
        lowerTopic.includes('cardiac muscle') || lowerTopic.includes('circulatory')) {
        return {
            mri: 'https://static.cambridge.org/binary/version/id/urn:cambridge.org:id:binary:20170614045535012-0877:9781107706958:64323fig16_4.png?pub-status=live',
            description: 'Cardiac imaging showing heart structure, chambers, valves, and coronary arteries. Essential for diagnosing cardiovascular conditions.',
            imageType: 'heart'
        };
    }
    
    // Lungs and Respiratory (from complete-human-body-db.js respiratory system)
    if (lowerTopic.includes('lung') || lowerTopic.includes('pulmonary') || lowerTopic.includes('respiratory') ||
        lowerTopic.includes('bronchial') || lowerTopic.includes('chest') || lowerTopic.includes('thoracic') ||
        lowerTopic.includes('bronchi') || lowerTopic.includes('alveoli') || lowerTopic.includes('pleura') ||
        lowerTopic.includes('diaphragm')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'lungs'),
            description: 'Chest imaging showing lung anatomy, airways, and pathology. Critical for respiratory disease diagnosis.',
            imageType: 'lungs'
        };
    }
    
    // Trachea
    if (lowerTopic.includes('trachea') || lowerTopic.includes('tracheal')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'trachea'),
            description: 'Tracheal imaging showing airway anatomy and pathology.',
            imageType: 'trachea'
        };
    }
    
    // Larynx and Pharynx
    if (lowerTopic.includes('larynx') || lowerTopic.includes('laryngeal') || lowerTopic.includes('pharynx') ||
        lowerTopic.includes('pharyngeal') || lowerTopic.includes('vocal cord')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'larynx'),
            description: 'Laryngeal and pharyngeal imaging showing upper airway anatomy and pathology.',
            imageType: 'larynx'
        };
    }
    
    // Liver and Digestive (from complete-human-body-db.js digestive system)
    if (lowerTopic.includes('liver') || lowerTopic.includes('hepatic')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'liver'),
            description: 'Liver imaging showing liver structure and pathology. Essential for hepatic disease evaluation.',
            imageType: 'liver'
        };
    }
    
    // Stomach
    if (lowerTopic.includes('stomach') || lowerTopic.includes('gastric')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'stomach'),
            description: 'Stomach imaging showing gastric anatomy and pathology.',
            imageType: 'stomach'
        };
    }
    
    // Pancreas
    if (lowerTopic.includes('pancreas') || lowerTopic.includes('pancreatic')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'pancreas'),
            description: 'Pancreas imaging showing pancreatic anatomy and pathology.',
            imageType: 'pancreas'
        };
    }
    
    // Spleen
    if (lowerTopic.includes('spleen') || lowerTopic.includes('splenic')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'spleen'),
            description: 'Spleen imaging showing splenic anatomy and pathology.',
            imageType: 'spleen'
        };
    }
    
    // Gallbladder
    if (lowerTopic.includes('gallbladder') || lowerTopic.includes('bile')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'gallbladder'),
            description: 'Gallbladder imaging showing biliary anatomy and pathology.',
            imageType: 'gallbladder'
        };
    }
    
    // Intestines
    if (lowerTopic.includes('intestine') || lowerTopic.includes('intestinal') || lowerTopic.includes('bowel')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'intestine'),
            description: 'Intestinal imaging showing bowel anatomy and pathology.',
            imageType: 'intestine'
        };
    }
    
    // Colon
    if (lowerTopic.includes('colon') || lowerTopic.includes('colonic')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'colon'),
            description: 'Colon imaging showing colonic anatomy and pathology.',
            imageType: 'colon'
        };
    }
    
    // Rectum
    if (lowerTopic.includes('rectum') || lowerTopic.includes('rectal')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'rectum'),
            description: 'Rectal imaging showing rectal anatomy and pathology.',
            imageType: 'rectum'
        };
    }
    
    // Esophagus
    if (lowerTopic.includes('esophagus') || lowerTopic.includes('oesophagus') || lowerTopic.includes('esophageal')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'esophagus'),
            description: 'Esophageal imaging showing esophageal anatomy and pathology.',
            imageType: 'esophagus'
        };
    }
    
    // Other digestive system parts
    if (lowerTopic.includes('digestive') || lowerTopic.includes('abdomen') || lowerTopic.includes('duodenum') ||
        lowerTopic.includes('gi tract') || lowerTopic.includes('gastrointestinal')) {
        return {
            mri: generateMedicalImageSVG('MRI', 'Abdomen', 'Abdominal MRI showing digestive organs'),
            description: 'Abdominal imaging showing digestive organs. Essential for GI pathology evaluation.',
            imageType: 'abdomen'
        };
    }
    
    // Kidneys and Urinary (from complete-human-body-db.js)
    if (lowerTopic.includes('kidney') || lowerTopic.includes('renal')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'kidneys'),
            description: 'Renal imaging showing kidney structure, collecting system, and urinary tract anatomy.',
            imageType: 'kidneys'
        };
    }
    
    // Bladder
    if (lowerTopic.includes('bladder') || lowerTopic.includes('urinary bladder')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'bladder'),
            description: 'Bladder imaging showing urinary bladder anatomy and pathology.',
            imageType: 'bladder'
        };
    }
    
    // Other urinary system parts
    if (lowerTopic.includes('urinary') || lowerTopic.includes('nephron') || lowerTopic.includes('ureter') ||
        lowerTopic.includes('urethra')) {
        return {
            mri: generateMedicalImageSVG('MRI', 'Urinary', 'Urinary system imaging'),
            description: 'Urinary system imaging showing anatomy and pathology.',
            imageType: 'urinary'
        };
    }
    
    // Thyroid
    if (lowerTopic.includes('thyroid') || lowerTopic.includes('thyroidal')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'thyroid'),
            description: 'Thyroid imaging showing thyroid anatomy and pathology.',
            imageType: 'thyroid'
        };
    }
    
    // Adrenals
    if (lowerTopic.includes('adrenal') || lowerTopic.includes('adrenals')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'adrenals'),
            description: 'Adrenal gland imaging showing adrenal anatomy and pathology.',
            imageType: 'adrenals'
        };
    }
    
    // Reproductive system - Ovaries, Uterus, Fallopian Tubes, Cervix, Vagina
    if (lowerTopic.includes('ovary') || lowerTopic.includes('ovarian') || lowerTopic.includes('uterus') ||
        lowerTopic.includes('uterine') || lowerTopic.includes('fallopian') || lowerTopic.includes('cervix') ||
        lowerTopic.includes('cervical') || lowerTopic.includes('vagina') || lowerTopic.includes('vaginal') ||
        lowerTopic.includes('gynecological') || lowerTopic.includes('gynecology')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'ovaries'),
            description: 'Reproductive system imaging showing female reproductive anatomy and pathology.',
            imageType: 'reproductive'
        };
    }
    
    // Reproductive system - Testes, Prostate, Penis
    if (lowerTopic.includes('testes') || lowerTopic.includes('testis') || lowerTopic.includes('testicular') ||
        lowerTopic.includes('prostate') || lowerTopic.includes('prostatic') || lowerTopic.includes('penis') ||
        lowerTopic.includes('penile') || lowerTopic.includes('urological') || lowerTopic.includes('urology')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'prostate'),
            description: 'Reproductive system imaging showing male reproductive anatomy and pathology.',
            imageType: 'reproductive'
        };
    }
    
    // Thyroid
    if (lowerTopic.includes('thyroid') || lowerTopic.includes('thyroidal')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'thyroid'),
            description: 'Thyroid imaging showing thyroid anatomy and pathology.',
            imageType: 'thyroid'
        };
    }
    
    // Adrenals
    if (lowerTopic.includes('adrenal') || lowerTopic.includes('adrenals')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'adrenals'),
            description: 'Adrenal gland imaging showing adrenal anatomy and pathology.',
            imageType: 'adrenals'
        };
    }
    
    // Reproductive system - Ovaries, Uterus, Fallopian Tubes, Cervix, Vagina
    if (lowerTopic.includes('ovary') || lowerTopic.includes('ovarian') || lowerTopic.includes('uterus') ||
        lowerTopic.includes('uterine') || lowerTopic.includes('fallopian') || lowerTopic.includes('cervix') ||
        lowerTopic.includes('cervical') || lowerTopic.includes('vagina') || lowerTopic.includes('vaginal') ||
        lowerTopic.includes('gynecological') || lowerTopic.includes('gynecology')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'ovaries'),
            description: 'Reproductive system imaging showing female reproductive anatomy and pathology.',
            imageType: 'reproductive'
        };
    }
    
    // Reproductive system - Testes, Prostate, Penis
    if (lowerTopic.includes('testes') || lowerTopic.includes('testis') || lowerTopic.includes('testicular') ||
        lowerTopic.includes('prostate') || lowerTopic.includes('prostatic') || lowerTopic.includes('penis') ||
        lowerTopic.includes('penile') || lowerTopic.includes('urological') || lowerTopic.includes('urology')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'prostate'),
            description: 'Reproductive system imaging showing male reproductive anatomy and pathology.',
            imageType: 'reproductive'
        };
    }
    
    // Ear and Hearing
    if (lowerTopic.includes('ear') || lowerTopic.includes('hearing') || lowerTopic.includes('auditory')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'ear'),
            description: 'Ear and auditory system imaging showing ear anatomy and pathology.',
            imageType: 'ear'
        };
    }
    
    // Eyes and Vision (including all eye diseases)
    if (lowerTopic.includes('eye') || lowerTopic.includes('vision') || lowerTopic.includes('retina') ||
        lowerTopic.includes('cornea') || lowerTopic.includes('cataract') || lowerTopic.includes('glaucoma') ||
        lowerTopic.includes('ocular') || lowerTopic.includes('ophthalmic') || lowerTopic.includes('retinal') ||
        lowerTopic.includes('myopia') || lowerTopic.includes('hyperopia') || lowerTopic.includes('hypermetropia') ||
        lowerTopic.includes('astigmatism') || lowerTopic.includes('presbyopia') || lowerTopic.includes('diabetic retinopathy') ||
        lowerTopic.includes('macular degeneration') || lowerTopic.includes('retinal detachment') || lowerTopic.includes('conjunctivitis') ||
        lowerTopic.includes('dry eye') || lowerTopic.includes('keratoconus') || lowerTopic.includes('uveitis') ||
        lowerTopic.includes('iritis') || lowerTopic.includes('blepharitis') || lowerTopic.includes('amblyopia') ||
        lowerTopic.includes('lazy eye') || lowerTopic.includes('strabismus') || lowerTopic.includes('squint') ||
        lowerTopic.includes('color blindness') || lowerTopic.includes('optic neuritis') || lowerTopic.includes('corneal ulcer') ||
        lowerTopic.includes('eye infection') || lowerTopic.includes('eye trauma') || lowerTopic.includes('eye injury') ||
        lowerTopic.includes('retinopathy')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'eye'),
            description: 'Eye and vision system imaging showing ocular anatomy and pathology.',
            imageType: 'eye'
        };
    }
    
    // Diabetes
    if (lowerTopic.includes('diabetes') || lowerTopic.includes('diabetic')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'diabetes'),
            description: 'Diabetes imaging showing brain and metabolic changes associated with diabetes.',
            imageType: 'diabetes'
        };
    }
    
    // Hypertension
    if (lowerTopic.includes('hypertension') || lowerTopic.includes('high blood pressure')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'hypertension'),
            description: 'Hypertension imaging showing cardiovascular and brain changes.',
            imageType: 'hypertension'
        };
    }
    
    // Hepatitis
    if (lowerTopic.includes('hepatitis')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'hepatitis'),
            description: 'Hepatitis imaging showing liver inflammation and pathology.',
            imageType: 'liver'
        };
    }
    
    // Influenza
    if (lowerTopic.includes('influenza') || lowerTopic.includes('flu')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'influenza'),
            description: 'Influenza imaging showing respiratory system changes.',
            imageType: 'lungs'
        };
    }
    
    // Obesity
    if (lowerTopic.includes('obesity') || lowerTopic.includes('obese')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'obesity'),
            description: 'Obesity imaging showing metabolic and body composition changes.',
            imageType: 'obesity'
        };
    }
    
    // Osteoporosis
    if (lowerTopic.includes('osteoporosis')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'osteoporosis'),
            description: 'Osteoporosis imaging showing bone density and structure changes.',
            imageType: 'bone'
        };
    }
    
    // Infection
    if (lowerTopic.includes('infection') && !lowerTopic.includes('tuberculosis') && !lowerTopic.includes('pneumonia') && 
        !lowerTopic.includes('hepatitis') && !lowerTopic.includes('covid')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'infection'),
            description: 'Infection imaging showing inflammatory changes and pathology.',
            imageType: 'infection'
        };
    }
    
    // Inflammation
    if (lowerTopic.includes('inflammation') || lowerTopic.includes('inflammatory')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'inflammation'),
            description: 'Inflammation imaging showing tissue changes and pathology.',
            imageType: 'inflammation'
        };
    }
    
    // Arthritis
    if (lowerTopic.includes('arthritis') || lowerTopic.includes('arthritic')) {
        return {
            mri: getMedicalImageURLFromSource(topic, 'mri', 'arthritis'),
            description: 'Arthritis imaging showing joint inflammation and pathology.',
            imageType: 'arthritis'
        };
    }
    
    // Bones and Musculoskeletal (from complete-human-body-db.js)
    if (lowerTopic.includes('bone') || lowerTopic.includes('skeletal') || lowerTopic.includes('muscle') ||
        lowerTopic.includes('joint') || lowerTopic.includes('spine') || lowerTopic.includes('vertebra') ||
        lowerTopic.includes('fracture') || lowerTopic.includes('skull') ||
        lowerTopic.includes('femur') || lowerTopic.includes('humerus') || lowerTopic.includes('pelvis') ||
        lowerTopic.includes('rib') || lowerTopic.includes('cartilage') || lowerTopic.includes('ligament')) {
        // Use actual image URL from MEDICAL_IMAGE_URLS for bones
        const bonesImage = MEDICAL_IMAGE_URLS['bone'] || MEDICAL_IMAGE_URLS['bones'] || MEDICAL_IMAGE_URLS['skeletal'] || MEDICAL_IMAGE_URLS['skeleton'];
        return {
            mri: bonesImage || getMedicalImageURLFromSource(topic, 'mri', 'bone'),
            ct: generateMedicalImageSVG('CT', 'Bone', '3D CT reconstruction'),
            xray: generateMedicalImageSVG('X-Ray', 'Bone', 'Radiograph showing bone structure'),
            description: 'Musculoskeletal imaging showing bone structure, joints, and soft tissues. X-ray for initial screening, CT for detail, MRI for soft tissue.',
            imageType: 'musculoskeletal'
        };
    }
    
    // Default medical imaging
    return {
        mri: generateMedicalImageSVG('MRI', 'Medical', 'General MRI scan'),
        ct: generateMedicalImageSVG('CT', 'Medical', 'General CT scan'),
        description: 'Medical imaging for diagnostic evaluation of the condition.'
    };
}

// Generate SVG placeholder for medical images with organ-specific shapes
function generateMedicalImageSVG(type, organ, description) {
    // Use unique IDs to avoid conflicts
    const uniqueId = Math.random().toString(36).substring(7);
    const organLower = organ.toLowerCase();
    
    // Create organ-specific shapes
    let shapeElements = '';
    if (organLower.includes('heart') || organLower.includes('cardiac')) {
        // Heart shape
        shapeElements = `<path d="M600,300 Q550,250 500,280 Q450,310 450,380 Q450,450 500,520 Q550,590 600,650 Q650,590 700,520 Q750,450 750,380 Q750,310 700,280 Q650,250 600,300" fill="#3b82f6" opacity="0.6"/>
<path d="M600,320 Q570,280 540,300 Q510,320 510,370 Q510,420 540,480 Q570,540 600,600 Q630,540 660,480 Q690,420 690,370 Q690,320 660,300 Q630,280 600,320" fill="#60a5fa" opacity="0.5"/>`;
    } else if (organLower.includes('brain') || organLower.includes('neurological')) {
        // Brain shape
        shapeElements = `<ellipse cx="600" cy="450" rx="270" ry="300" fill="#3b82f6" opacity="0.5"/>
<path d="M450,400 Q430,380 430,360 Q430,340 450,320" stroke="#60a5fa" stroke-width="3" fill="none" opacity="0.6"/>
<path d="M550,350 Q530,330 530,310 Q530,290 550,270" stroke="#60a5fa" stroke-width="3" fill="none" opacity="0.6"/>
<path d="M650,350 Q670,330 670,310 Q670,290 650,270" stroke="#60a5fa" stroke-width="3" fill="none" opacity="0.6"/>
<path d="M750,400 Q770,380 770,360 Q770,340 750,320" stroke="#60a5fa" stroke-width="3" fill="none" opacity="0.6"/>`;
    } else if (organLower.includes('lung') || organLower.includes('respiratory')) {
        // Lung shape (two lobes)
        shapeElements = `<ellipse cx="500" cy="450" rx="180" ry="280" fill="#3b82f6" opacity="0.5"/>
<ellipse cx="700" cy="450" rx="180" ry="280" fill="#3b82f6" opacity="0.5"/>`;
    } else {
        // Default oval shape
        shapeElements = `<ellipse cx="600" cy="450" rx="270" ry="300" fill="#3b82f6" opacity="0.5"/>
<ellipse cx="600" cy="450" rx="225" ry="255" fill="#60a5fa" opacity="0.4"/>
<ellipse cx="600" cy="450" rx="180" ry="210" fill="#93c5fd" opacity="0.3"/>`;
    }
    
    // Create SVG
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900">
<defs>
<linearGradient id="scanGrad${uniqueId}" x1="0%" y1="0%" x2="100%" y2="100%">
<stop offset="0%" style="stop-color:#0f172a;stop-opacity:1" />
<stop offset="50%" style="stop-color:#1e293b;stop-opacity:1" />
<stop offset="100%" style="stop-color:#0f172a;stop-opacity:1" />
</linearGradient>
<pattern id="scanPattern${uniqueId}" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
<circle cx="15" cy="15" r="1.5" fill="#334155" opacity="0.3"/>
</pattern>
</defs>
<rect width="1200" height="900" fill="url(#scanGrad${uniqueId})"/>
<rect width="1200" height="900" fill="url(#scanPattern${uniqueId})"/>
<line x1="0" y1="150" x2="1200" y2="150" stroke="#475569" stroke-width="1" opacity="0.2"/>
<line x1="0" y1="300" x2="1200" y2="300" stroke="#475569" stroke-width="1" opacity="0.2"/>
<line x1="0" y1="450" x2="1200" y2="450" stroke="#475569" stroke-width="1" opacity="0.2"/>
<line x1="0" y1="600" x2="1200" y2="600" stroke="#475569" stroke-width="1" opacity="0.2"/>
<line x1="0" y1="750" x2="1200" y2="750" stroke="#475569" stroke-width="1" opacity="0.2"/>
${shapeElements}
<text x="600" y="75" font-family="Arial,sans-serif" font-size="42" font-weight="bold" fill="#ffffff" text-anchor="middle">${type}</text>
<text x="600" y="120" font-family="Arial,sans-serif" font-size="27" fill="#cbd5e1" text-anchor="middle">${organ}</text>
<text x="600" y="825" font-family="Arial,sans-serif" font-size="18" fill="#94a3b8" text-anchor="middle">${description}</text>
<circle cx="75" cy="75" r="5" fill="#ffffff"/>
<circle cx="1125" cy="75" r="5" fill="#ffffff"/>
<circle cx="75" cy="825" r="5" fill="#ffffff"/>
<circle cx="1125" cy="825" r="5" fill="#ffffff"/>
</svg>`;
    
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

// Generate dynamic content using AI (fallback to template if API not available)
async function generateDynamicContent(topic, source) {
    try {
        // Try to use a free AI API for dynamic content
        // Using a simple approach - you can replace this with OpenAI, Anthropic, etc.
        const response = await fetch('https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                inputs: `Generate a comprehensive medical educational article about ${topic}. Include information about: clinical presentation, diagnostic methods, imaging findings, treatment approaches, and educational value for medical students.`,
                parameters: {
                    max_length: 500,
                    temperature: 0.7
                }
            })
        });
        
        if (response.ok) {
            const data = await response.json();
            return data[0]?.generated_text || null;
        }
    } catch (error) {
        console.log('[AI] API not available, using template content');
    }
    
    // Fallback to enhanced template-based content
    return generateTemplateContent(topic, source);
}

// Generate comprehensive medical information
function generateComprehensiveMedicalInfo(topic) {
    const lowerTopic = topic.toLowerCase();
    
    // Comprehensive medical information structure
    let info = {
        whatIsIt: '',
        causes: '',
        stages: '',
        prevention: ''
    };
    
    // Topic-specific comprehensive information
    if (lowerTopic.includes('brain') || lowerTopic.includes('tumor') || lowerTopic.includes('cancer')) {
        info.whatIsIt = `${topic} refers to an abnormal growth of cells in the brain. Brain tumors can be benign (non-cancerous) or malignant (cancerous). They can originate in the brain (primary) or spread from other parts of the body (metastatic). The brain controls all body functions, and tumors can affect cognitive function, movement, sensation, and other neurological processes.`;
        info.causes = `The exact causes of ${topic} are often unknown, but several risk factors have been identified: genetic mutations and inherited genetic syndromes (such as neurofibromatosis, Li-Fraumeni syndrome), exposure to ionizing radiation (especially in childhood), age (risk increases with age), family history of brain tumors, exposure to certain chemicals (pesticides, solvents, vinyl chloride), compromised immune system, and previous cancer history. Some tumors may develop spontaneously without identifiable risk factors.`;
        info.stages = `Brain tumors are typically classified by grade (I-IV) rather than traditional staging: Grade I (Benign): Slow-growing, well-defined borders, rarely spread, often curable with surgery. Grade II (Low-grade malignant): Slow-growing but may recur, can transform to higher grades. Grade III (Malignant): Actively reproducing abnormal cells, infiltrate nearby tissue, require aggressive treatment. Grade IV (Highly malignant): Most aggressive, rapid growth, poor prognosis, includes glioblastoma multiforme. Additionally, tumors are classified by location (frontal lobe, temporal lobe, etc.) and cell type (glioma, meningioma, astrocytoma, etc.).`;
        info.prevention = `Prevention strategies for ${topic} include: minimizing exposure to ionizing radiation (use protective equipment, limit unnecessary CT scans), avoiding known carcinogens (pesticides, industrial chemicals), maintaining a healthy lifestyle (balanced diet rich in antioxidants, regular exercise), protecting the head from trauma (wear helmets during sports/cycling), managing chronic inflammation, regular health check-ups for early detection, genetic counseling if family history exists, and avoiding smoking and excessive alcohol consumption. Early detection through regular medical check-ups can improve outcomes significantly.`;
    } else if (lowerTopic.includes('heart') || lowerTopic.includes('cardiac') || lowerTopic.includes('cardiovascular')) {
        info.whatIsIt = `${topic} refers to conditions affecting the heart and blood vessels. The heart is a muscular organ that pumps blood throughout the body, supplying oxygen and nutrients to tissues. Heart conditions can affect the heart muscle, valves, rhythm, or blood vessels, leading to various cardiovascular diseases.`;
        info.causes = `Common causes include: coronary artery disease (plaque buildup in arteries), high blood pressure (hypertension), high cholesterol levels, diabetes, smoking and tobacco use, obesity and sedentary lifestyle, family history and genetics, age (risk increases with age), stress and mental health factors, excessive alcohol consumption, and certain medications or drug abuse.`;
        info.stages = `Heart conditions progress through stages: Stage A (At Risk): Presence of risk factors but no structural heart disease. Stage B (Structural Disease): Structural heart disease present but no symptoms. Stage C (Symptomatic): Structural heart disease with current or previous symptoms. Stage D (Advanced): Advanced heart disease requiring specialized interventions. Additionally, conditions may be classified by severity (mild, moderate, severe) and functional capacity (NYHA Class I-IV).`;
        info.prevention = `Prevention includes: maintaining a heart-healthy diet (low sodium, low saturated fats, high fiber), regular physical exercise (150 minutes/week moderate intensity), maintaining healthy weight, avoiding smoking and secondhand smoke, managing blood pressure and cholesterol, controlling diabetes, limiting alcohol intake, managing stress through relaxation techniques, regular health screenings, taking prescribed medications as directed, and getting adequate sleep (7-9 hours per night).`;
    } else if (lowerTopic.includes('diabetes')) {
        info.whatIsIt = `${topic} is a chronic metabolic disorder characterized by high blood glucose levels due to insulin deficiency or resistance. Type 1 diabetes results from autoimmune destruction of insulin-producing cells. Type 2 diabetes involves insulin resistance and relative insulin deficiency. Gestational diabetes occurs during pregnancy.`;
        info.causes = `Causes include: Type 1: Autoimmune destruction of beta cells, genetic predisposition, viral infections, environmental triggers. Type 2: Insulin resistance, genetic factors, obesity and sedentary lifestyle, age (risk increases with age), family history, ethnicity (higher risk in certain populations), gestational diabetes history, polycystic ovary syndrome, and metabolic syndrome.`;
        info.stages = `Diabetes progression stages: Prediabetes: Elevated blood glucose but not meeting diabetes criteria. Early Diabetes: Newly diagnosed, may be asymptomatic. Established Diabetes: Chronic condition requiring ongoing management. Advanced Diabetes: Complications present (neuropathy, retinopathy, nephropathy). Additionally classified by glycemic control: Well-controlled (HbA1c <7%), Moderately controlled (HbA1c 7-9%), Poorly controlled (HbA1c >9%).`;
        info.prevention = `Prevention strategies: maintain healthy weight through diet and exercise, eat balanced diet (whole grains, vegetables, lean proteins), limit sugar and refined carbohydrates, regular physical activity (30 minutes most days), avoid smoking, limit alcohol consumption, manage stress, get adequate sleep, regular blood glucose monitoring if at risk, annual health check-ups, and early intervention for prediabetes.`;
    } else {
        // Generic comprehensive template
        info.whatIsIt = `${topic} is a medical condition that affects various aspects of human health. Understanding ${topic} is crucial for medical professionals as it involves complex interactions between anatomical structures, physiological processes, and pathological mechanisms. This condition can manifest in different ways depending on individual factors and disease progression.`;
        info.causes = `${topic} can be caused by multiple factors including: genetic predisposition and inherited conditions, environmental exposures (toxins, pollutants, radiation), lifestyle factors (diet, exercise, smoking, alcohol), infections (bacterial, viral, fungal), autoimmune reactions, metabolic disorders, trauma or injury, age-related changes, hormonal imbalances, and medication side effects. Often, multiple factors interact to cause the condition.`;
        info.stages = `The progression of ${topic} typically follows stages: Early Stage: Initial development, often asymptomatic or with mild symptoms. Progressive Stage: Condition advances, symptoms become more apparent, functional changes occur. Advanced Stage: Significant symptoms and complications, may require intensive treatment. Chronic Stage: Long-term management required, potential for complications. Additionally, conditions may be classified by severity (mild, moderate, severe) and functional impact on daily activities.`;
        info.prevention = `Prevention strategies for ${topic} include: maintaining a healthy lifestyle (balanced diet, regular exercise), avoiding known risk factors and environmental hazards, regular health screenings and check-ups, managing underlying conditions, following medical advice and treatment plans, vaccination where applicable, stress management, adequate sleep and rest, avoiding harmful substances (tobacco, excessive alcohol), and early intervention when symptoms appear.`;
    }
    
    return info;
}

// Enhanced template-based content generation
function generateTemplateContent(topic, source) {
    const lowerTopic = topic.toLowerCase();
    const comprehensiveInfo = generateComprehensiveMedicalInfo(topic);
    
    // Generate comprehensive abstract with all information
    const comprehensiveAbstract = `
        <h5>What is ${topic}?</h5>
        <p>${comprehensiveInfo.whatIsIt}</p>
        
        <h5>How Can ${topic} Be Caused?</h5>
        <p>${comprehensiveInfo.causes}</p>
        
        <h5>Stages of ${topic}</h5>
        <p>${comprehensiveInfo.stages}</p>
        
        <h5>How to Prevent ${topic}</h5>
        <p>${comprehensiveInfo.prevention}</p>
    `;
    
    // Generate topic-specific content
    let content = {
        abstract: comprehensiveAbstract,
        methodology: `The study of ${topic} involves multiple diagnostic modalities and imaging techniques. This educational review synthesizes current knowledge about ${topic}, drawing from peer-reviewed research and clinical guidelines.`,
        results: `Analysis of ${topic} reveals important clinical and anatomical considerations. Medical imaging plays a crucial role in the assessment and diagnosis of conditions related to ${topic}.`,
        discussion: `The findings related to ${topic} have significant implications for clinical practice. Medical students should understand the anatomical, physiological, and pathological aspects of ${topic} to provide optimal patient care.`
    };
    
    // Add topic-specific details
    if (lowerTopic.includes('respiratory') || lowerTopic.includes('lung')) {
        content.abstract = `The respiratory system is responsible for gas exchange and is essential for life. This comprehensive review examines the clinical manifestations and diagnostic approaches for respiratory conditions. Understanding respiratory anatomy, physiology, and pathology is crucial for medical students.`;
        content.methodology = `Respiratory system evaluation involves clinical assessment, pulmonary function tests, and imaging studies including chest X-rays, CT scans, and MRI. This educational review covers the anatomical structures, physiological processes, and common pathologies affecting the respiratory system.`;
        content.results = `The respiratory system consists of upper and lower airways, lungs, and associated structures. Imaging studies such as chest CT and MRI provide detailed visualization of lung parenchyma, airways, and pleural spaces, essential for diagnosing respiratory conditions.`;
        content.discussion = `Respiratory conditions range from common infections to serious diseases like pneumonia, COPD, and lung cancer. Medical students must understand the anatomy of the respiratory tract, mechanisms of breathing, and interpretation of respiratory imaging studies.`;
    } else if (lowerTopic.includes('brain') || lowerTopic.includes('neurological')) {
        content.abstract = `The brain and nervous system control all body functions. This comprehensive review examines neurological conditions and their diagnostic approaches. Neuroanatomy and neuroimaging are fundamental topics for medical education.`;
        content.methodology = `Neurological evaluation requires understanding of brain anatomy, including cerebral hemispheres, brainstem, and cerebellum. Diagnostic imaging with MRI and CT provides essential information about brain structure and pathology.`;
        content.results = `Brain imaging reveals detailed anatomy including gray matter, white matter, ventricles, and vascular structures. MRI is superior for soft tissue detail, while CT is faster and better for acute conditions and bone structures.`;
        content.discussion = `Neurological conditions require careful assessment of imaging findings. Medical students must learn to identify normal brain anatomy and recognize common pathological findings in neurological imaging studies.`;
    } else if (lowerTopic.includes('heart') || lowerTopic.includes('cardiac')) {
        content.abstract = `The cardiovascular system, centered around the heart, is vital for maintaining circulation. This review examines cardiac anatomy, physiology, and diagnostic imaging approaches essential for medical students.`;
        content.methodology = `Cardiac evaluation involves ECG, echocardiography, and advanced imaging with cardiac MRI and CT angiography. Understanding heart anatomy including chambers, valves, and coronary arteries is fundamental.`;
        content.results = `Cardiac imaging provides detailed visualization of heart structure and function. Cardiac MRI offers excellent soft tissue contrast, while CT angiography visualizes coronary arteries and cardiac anatomy with high spatial resolution.`;
        content.discussion = `Cardiovascular disease is a leading cause of mortality. Medical students must understand cardiac anatomy, physiology, and the role of imaging in diagnosing conditions like coronary artery disease, heart failure, and valvular disorders.`;
    }
    
    return content;
}
