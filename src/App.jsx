import React, { useState, useEffect, useRef } from 'react';

// Project data structure for easier management
const projectsData = [
  {
    id: 'churn-prediction',
    title: 'Customer Churn Prediction Model',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down"><polyline points="22 17 13.5 8.5 8.5 13.5 2 7"/><polyline points="16 17 22 17 22 11"/></svg>',
    description: 'Developed a robust **Machine Learning** model using **Python** and **Scikit-learn** to predict customer churn. Employed **Pandas** for intricate data preprocessing and feature engineering, leveraging **Statistics and Probability** principles for model evaluation and interpretability. Visualized key churn drivers using **Matplotlib** and **Seaborn**.',
    fullDescription: 'This project focused on building a predictive model to identify customers at high risk of churning from a telecom service. I utilized a comprehensive dataset, performing extensive data cleaning and feature engineering with **Pandas** and **NumPy**. Various **Machine Learning** algorithms from **Scikit-learn**, such as Random Forest and Gradient Boosting, were experimented with, and the best-performing model (Random Forest Classifier) achieved an accuracy of 92%. Statistical metrics like precision, recall, and F1-score were used for rigorous model evaluation. The insights gained from this model can help the company proactively retain customers and reduce churn rates, directly impacting revenue. **Matplotlib** and **Seaborn** were crucial for visualizing customer demographics, usage patterns, and churn probabilities.',
    techStack: ['Python', 'Machine Learning', 'Pandas', 'Statistics', 'Matplotlib', 'Seaborn'],
    tagColors: { // Specific colors for tags
      'Python': 'bg-blue-100 text-blue-800',
      'Machine Learning': 'bg-green-100 text-green-800',
      'Pandas': 'bg-purple-100 text-purple-800',
      'Statistics': 'bg-yellow-100 text-yellow-800',
      'Matplotlib': 'bg-red-100 text-red-800',
      'Seaborn': 'bg-teal-100 text-teal-800',
    },
    githubLink: 'https://github.com/yourusername/customer-churn-prediction',
    liveDemoLink: '#', // Replace with actual live demo link if available
  },
  {
    id: 'nlp-sentiment',
    title: 'Advanced NLP Sentiment Analysis',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-square-more"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 10h.01"/><path d="M12 10h.01"/><path d="M16 10h.01"/></svg>',
    description: 'Developed an **NLP** model using **Python** and **Deep Learning** (TensorFlow/Keras) for nuanced sentiment analysis on large text datasets. Utilized **Pandas** and **NumPy** for efficient text preprocessing, vectorization, and managing high-dimensional data, drawing on **Linear Algebra** principles. Implemented **Data Visualization** with **Seaborn** to present sentiment distribution trends.',
    fullDescription: 'This project involved building a sophisticated **Natural Language Processing (NLP)** system to analyze sentiment from customer reviews and social media data. I designed and trained **Deep Learning** models, specifically Convolutional Neural Networks (CNNs) and Recurrent Neural Networks (RNNs) using **TensorFlow/Keras** in **Python**. Extensive text preprocessing, including tokenization, stemming, and vectorization, was performed using **Pandas** and **NumPy**. The underlying **Linear Algebra** concepts were critical for understanding embedding spaces and network operations. The system classifies sentiment as positive, negative, or neutral, providing valuable insights for business strategy. **Seaborn** was used to create compelling visualizations of sentiment trends over time and across different product categories.',
    techStack: ['NLP', 'Deep Learning', 'Python', 'Pandas', 'NumPy', 'Linear Algebra', 'Seaborn'],
    tagColors: {
      'NLP': 'bg-yellow-100 text-yellow-800',
      'Deep Learning': 'bg-purple-100 text-purple-800',
      'Python': 'bg-blue-100 text-blue-800',
      'Pandas': 'bg-green-100 text-green-800',
      'NumPy': 'bg-red-100 text-red-800',
      'Linear Algebra': 'bg-orange-100 text-orange-800',
      'Seaborn': 'bg-teal-100 text-teal-800',
    },
    githubLink: 'https://github.com/yourusername/nlp-sentiment-analysis',
    liveDemoLink: '#',
  },
  {
    id: 'sales-forecasting',
    title: 'Dynamic Sales Forecasting & SQL Analysis',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-area-chart"><path d="M3 3v18h18"/><path d="M7 15l4-5 4 2 5-5"/></svg>',
    description: 'Developed a comprehensive sales forecasting solution, integrating advanced **Statistical and Probability** models using **Python** (NumPy, Pandas). Conducted extensive data extraction and manipulation using **SQL**. Applied **Calculus** concepts for trend analysis and growth projections. Visualized forecasts and historical performance through interactive dashboards using **Matplotlib** and **Seaborn** for effective **Data Visualization**.',
    fullDescription: 'This project focused on developing a robust sales forecasting system to predict future sales volumes for a retail business. I began by extracting and cleaning historical sales data using complex **SQL** queries. Advanced **Statistical and Probability** models, including ARIMA and Prophet, were implemented in **Python** (with **NumPy** and **Pandas**) to capture seasonality and trends. The application of **Calculus** was instrumental in understanding growth rates and optimizing forecasting parameters. The forecasts were then presented through interactive **Data Visualization** dashboards built with **Matplotlib** and **Seaborn**, allowing stakeholders to explore predicted sales and historical performance.',
    techStack: ['SQL', 'Python', 'Statistical Modeling', 'Data Visualization', 'Calculus', 'Matplotlib', 'Seaborn'],
    tagColors: {
      'SQL': 'bg-gray-200 text-gray-800',
      'Python': 'bg-blue-100 text-blue-800',
      'Statistical Modeling': 'bg-green-100 text-green-800',
      'Data Visualization': 'bg-purple-100 text-purple-800',
      'Calculus': 'bg-yellow-100 text-yellow-800',
      'Matplotlib': 'bg-red-100 text-red-800',
      'Seaborn': 'bg-teal-100 text-teal-800',
    },
    githubLink: 'https://github.com/yourusername/sales-forecasting',
    liveDemoLink: '#',
  },
  {
    id: 'image-classification',
    title: 'Image Classification with Deep Learning',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-image-down"><path d="M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10.3"/><path d="M22 17v5h-5"/><path d="M17 22l5-5"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.5-3.5c-.92-.92-2.02-1.38-3.12-1.38A4.13 4.13 0 0 0 10 12.42V13l-3.26 3.26c-.92.92-1.38 2.02-1.38 3.12a4.13 4.13 0 0 0 1.38 3.12L21 22"/></svg>',
    description: 'Developed a **Deep Learning** model in **Python** for image classification, utilizing convolutional neural networks (CNNs). Leveraged **NumPy** for efficient array manipulations and **Matplotlib** for visualizing training progress and model predictions. Applied **Linear Algebra** concepts in understanding CNN architectures and optimizing network weights.',
    fullDescription: 'This project involved building and training a **Deep Learning** model for image classification, capable of categorizing images into predefined classes. I primarily used **Python** with popular libraries like TensorFlow/Keras to construct and train Convolutional Neural Networks (CNNs). **NumPy** was essential for handling and processing image data as multi-dimensional arrays. The theoretical foundation of **Linear Algebra** was crucial for understanding the internal workings of CNNs, including convolution operations and backpropagation. **Matplotlib** was used extensively to visualize image datasets, model training history, and classification results, providing clear insights into model performance.',
    techStack: ['Deep Learning', 'Python', 'NumPy', 'Matplotlib', 'Linear Algebra'],
    tagColors: {
      'Deep Learning': 'bg-purple-100 text-purple-800',
      'Python': 'bg-blue-100 text-blue-800',
      'NumPy': 'bg-red-100 text-red-800',
      'Matplotlib': 'bg-green-100 text-green-800',
      'Linear Algebra': 'bg-orange-100 text-orange-800',
    },
    githubLink: 'https://github.com/yourusername/image-classification-dl',
    liveDemoLink: '#',
  },
  {
    id: 'fraud-detection',
    title: 'Fraud Detection System',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-alert"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>',
    description: 'Developed a real-time **Machine Learning** system in **Python** to identify fraudulent transactions. Utilized **SQL** for data extraction from financial databases and applied advanced **Statistics and Probability** techniques for anomaly detection. Employed **Pandas** and **NumPy** for data processing and **Seaborn** for visualizing fraud patterns.',
    fullDescription: 'This project focused on building a robust, real-time **Machine Learning** system to detect fraudulent transactions within a financial dataset. I leveraged **Python** and its ecosystem (Scikit-learn, Pandas, NumPy) to implement various classification algorithms, including Isolation Forest and SVMs, specifically tailored for anomaly detection. Data was meticulously extracted and preprocessed using **SQL** queries to handle large transactional volumes. A deep understanding of **Statistics and Probability** was applied to define anomaly thresholds and evaluate model performance metrics like precision and recall, crucial for imbalanced datasets. **Seaborn** played a vital role in visualizing transaction distributions and highlighting potential fraudulent clusters.',
    techStack: ['Machine Learning', 'Python', 'SQL', 'Statistics', 'Pandas', 'NumPy', 'Seaborn'],
    tagColors: {
      'Machine Learning': 'bg-green-100 text-green-800',
      'Python': 'bg-blue-100 text-blue-800',
      'SQL': 'bg-gray-200 text-gray-800',
      'Statistics': 'bg-yellow-100 text-yellow-800',
      'Pandas': 'bg-purple-100 text-purple-800',
      'NumPy': 'bg-red-100 text-red-800',
      'Seaborn': 'bg-teal-100 text-teal-800',
    },
    githubLink: 'https://github.com/yourusername/fraud-detection',
    liveDemoLink: '#',
  },
  {
    id: 'recommendation-engine',
    title: 'Personalized Recommendation Engine',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-thumbs-up"><path d="M7 10v12c0 .5.5 1 1 1h3l2-3h3.5a2 2 0 0 0 2-2v-2.79a2 2 0 0 0-1.11-1.71l-1.94-1.11a2 2 0 0 1-.83-2.15V4a2 2 0 0 0-2-2h-1a2 2 0 0 0-2 2v7.5L7 10z"/></svg>',
    description: 'Built a **Deep Learning** and **Machine Learning** powered recommendation engine in **Python**. Implemented collaborative filtering and content-based methods, leveraging **Linear Algebra** for matrix factorization. Used **Pandas** and **NumPy** for data handling and **Matplotlib** for visualizing recommendation patterns and user behavior.',
    fullDescription: 'This project involved designing and implementing a **Personalized Recommendation Engine** using a hybrid approach combining **Deep Learning** and traditional **Machine Learning** techniques. Developed in **Python**, the engine utilized collaborative filtering for user-item interactions and content-based filtering for item features. **Linear Algebra** concepts, particularly matrix factorization (e.g., Singular Value Decomposition), were fundamental to the collaborative filtering component. **Pandas** and **NumPy** were extensively used for efficient data loading, preprocessing, and manipulation of large user-item matrices. **Matplotlib** was instrumental in visualizing user clusters, item similarities, and the overall effectiveness of the recommendation algorithms, providing clear insights into user preferences and system performance.',
    techStack: ['Deep Learning', 'Machine Learning', 'Python', 'Linear Algebra', 'Pandas', 'NumPy', 'Matplotlib'],
    tagColors: {
      'Deep Learning': 'bg-purple-100 text-purple-800',
      'Machine Learning': 'bg-green-100 text-green-800',
      'Python': 'bg-blue-100 text-blue-800',
      'Linear Algebra': 'bg-orange-100 text-orange-800',
      'Pandas': 'bg-red-100 text-red-800',
      'NumPy': 'bg-yellow-100 text-yellow-800',
      'Matplotlib': 'bg-teal-100 text-teal-800',
    },
    githubLink: 'https://github.com/yourusername/recommendation-engine',
    liveDemoLink: '#',
  },
];

const skillsData = {
  column1: [
    {
      title: "Core Data Science",
      skills: [
        { name: 'Statistics & Probability', icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-percent"><line x1="19" x2="5" y1="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>' },
        { name: 'Mathematics', icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-calculator"><rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="8" x2="16" y1="10" y2="10"/><line x1="8" x2="12" y1="14" y2="14"/><line x1="16" x2="16" y1="14" y2="18"/></svg>' },
        { name: 'Machine Learning', icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-brain"><path d="M12 2a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z"/><path d="M12 12a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2z"/><path d="M10 22h4"/><path d="M22 10v4"/><path d="M2 10v4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M20 12h2"/><path d="M2 12h2"/></svg>' },
        { name: 'Data Visualization', icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-pie-chart"><path d="M12 2v10h10"/><path d="M21.1 15.1A9 9 0 1 1 8.9 2.9"/></svg>' },
        { name: 'A/B Testing', icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-beaker"><path d="M4.5 3h15"/><path d="M6 3v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3"/><path d="M6 14h12"/></svg>' },
      ]
    },
    {
      title: "Programming & Databases",
      skills: [
        { name: 'Python', icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-terminal"><polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/></svg>' },
        { name: 'C++', icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-code-2"><polyline points="18 16 22 12 18 8"/><polyline points="6 8 2 12 6 16"/><line x1="10" x2="14" y1="4" y2="20"/></svg>' },
        { name: 'MySQL', icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-database"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/></svg>' },
        { name: 'Data Warehousing', icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-warehouse"><path d="M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3 6.5l8-4.2a2 2 0 0 1 2 0l8 4.2a2 2 0 0 1 1 1.85Z"/><path d="M22 22V11l-10-5L2 11v11"/><path d="M12 22V12"/><path d="M12 12L2 17"/><path d="M12 12l10 5"/></svg>' },
      ]
    }
  ],
  column2: [
    {
      title: "Tools & Libraries",
      subCategories: [
        {
          title: "Analysis & Processing",
          skills: [
            { name: 'Pandas', icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-table-cells-split"><path d="M12 14v7"/><path d="M12 3v7"/><path d="M2 10h20"/><path d="M2 14h20"/><rect width="20" height="18" x="2" y="3" rx="2"/></svg>' },
            { name: 'NumPy', icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sigma"/><path d="M18 5H6l6 9-6 9h12"/></svg>' },
          ]
        },
        {
          title: "Visualization",
          skills: [
            { name: 'Matplotlib', icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-line-chart"><path d="M3 3v18h18"/><path d="M18 6l-6 6-4-4-3 3"/></svg>' },
            { name: 'Seaborn', icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/></svg>' },
            { name: 'Plotly', icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-area-chart"><path d="M3 3v18h18"/><path d="M7 15l4-5 4 2 5-5"/></svg>' },
            { name: 'Tableau / Power BI', icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bar-chart-big"><path d="M3 3v18h18"/><path d="M7 12h3"/><path d="M12 8h3"/><path d="M17 16h3"/></svg>' },
          ]
        }
      ]
    },
    {
      title: "Platforms & Version Control",
      skills: [
        { name: 'Git', icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-git-branch"><line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>' },
        { name: 'GitHub / GitLab', icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-github"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3.5 0 4.1-1.7 4.1-3.5 0-.9-.3-1.6-.8-2.3.2-.7.6-2 .1-2.7 0 0-1.2-.4-4 .9-1.1-.3-2.3-.3-3.4 0-2.8-1.3-4-.9-4-.9-.5.7-.2 2 .1 2.7-.5.7-.8 1.4-.8 2.3 0 1.8.6 3.5 4.1 3.5-.6.5-1 1.2-1 3.2v4"/></svg>' },
        { name: 'Jupyter Notebook', icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-notebook-tabs"><path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M15 2v20"/><path d="M15 7h5"/><path d="M15 12h5"/><path d="M15 17h5"/></svg>' },
      ]
    }
  ]
};

// Modal Component for Project Details
const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop with blur */}
      <div
        className="absolute inset-0 bg-gray-900 bg-opacity-75 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white dark:bg-slate-800 rounded-xl shadow-2xl max-w-2xl w-full p-8 m-4 transform scale-100 opacity-100 transition-all duration-300 ease-out">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white text-3xl font-bold leading-none"
          aria-label="Close"
        >
          &times;
        </button>
        <h3 className="text-3xl font-bold text-indigo-700 dark:text-indigo-400 mb-4 border-b dark:border-slate-600 pb-2">
          {project.title}
        </h3>
        <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed" dangerouslySetInnerHTML={{ __html: project.fullDescription }}></p>

        <div className="mb-6">
          <h4 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-2">Technologies Used:</h4>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech, index) => (
              <span key={index} className={`text-sm font-medium px-3 py-1 rounded-full ${project.tagColors[tech] || 'bg-gray-100 text-gray-800'}`}>
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-4 justify-center">
          {project.githubLink && (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 bg-gray-800 text-white font-semibold rounded-full shadow-md hover:bg-gray-700 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-github mr-2"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3.5 0 4.1-1.7 4.1-3.5 0-.9-.3-1.6-.8-2.3.2-.7.6-2 .1-2.7 0 0-1.2-.4-4 .9-1.1-.3-2.3-.3-3.4 0-2.8-1.3-4-.9-4-.9-.5.7-.2 2 .1 2.7-.5.7-.8 1.4-.8 2.3 0 1.8.6 3.5 4.1 3.5-.6.5-1 1.2-1 3.2v4"/></svg>
              GitHub Repo
            </a>
          )}
          {project.liveDemoLink && project.liveDemoLink !== '#' && (
            <a
              href={project.liveDemoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white font-semibold rounded-full shadow-md hover:bg-indigo-700 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-external-link mr-2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

// New Chatbot Modal Component
const ChatbotModal = ({ onClose, portfolioData }) => {
  const [messages, setMessages] = useState([
    { from: 'ai', text: "Hello! I'm Mohit's AI assistant. Feel free to ask me anything about his skills or projects." }
  ]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatHistoryRef = useRef(null);

  useEffect(() => {
    // Scroll to the bottom of the chat history when new messages are added
    if (chatHistoryRef.current) {
      chatHistoryRef.current.scrollTop = chatHistoryRef.current.scrollHeight;
    }
  }, [messages]);

  const callGeminiAPI = async (prompt) => {
    setIsLoading(true);
    // IMPORTANT: In a real application, you would not hardcode the API key.
    // This is an example. Leave the apiKey string empty.
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

    const systemPrompt = `You are a helpful and friendly AI assistant representing Mohit Chandra, a Data Scientist. Your goal is to answer questions about his skills, experience, and projects based ONLY on the context provided below. Keep your answers concise, professional, and directly related to the portfolio. Do not invent any information. If a question is outside the scope of the provided context (e.g., asking for personal opinions, contact information not listed, or unrelated topics), politely state that you can only answer questions about Mohit's professional portfolio.

Context:
${JSON.stringify(portfolioData, null, 2)}
`;

    const payload = {
      contents: [{
        parts: [{ text: `${systemPrompt}\n\nUser Question: ${prompt}` }]
      }],
    };

    try {
      let response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`API call failed with status: ${response.status}`);
      }

      const result = await response.json();
      const candidate = result.candidates?.[0];

      if (candidate && candidate.content?.parts?.[0]?.text) {
        return candidate.content.parts[0].text;
      } else {
        return "I'm sorry, I couldn't generate a response at the moment. Please try again.";
      }
    } catch (error) {
      console.error('Error calling Gemini API:', error);
      return "I'm having a little trouble connecting. Please check the console for details and try again later.";
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!userInput.trim() || isLoading) return;

    const userMessage = { from: 'user', text: userInput };
    setMessages(prev => [...prev, userMessage]);
    setUserInput('');

    const aiResponseText = await callGeminiAPI(userInput);
    const aiMessage = { from: 'ai', text: aiResponseText };
    setMessages(prev => [...prev, aiMessage]);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
       <div className="absolute inset-0 bg-gray-900 bg-opacity-75 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-white dark:bg-slate-800 rounded-xl shadow-2xl max-w-lg w-full m-4 flex flex-col h-[70vh] transform scale-100 opacity-100 transition-all duration-300 ease-out">
        <div className="flex items-center justify-between p-4 border-b dark:border-slate-700">
           <h3 className="text-xl font-bold text-indigo-700 dark:text-indigo-400">✨ Ask my AI Assistant</h3>
           <button onClick={onClose} className="text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white text-3xl font-bold leading-none" aria-label="Close">&times;</button>
        </div>
        
        <div ref={chatHistoryRef} className="flex-grow p-4 space-y-4 overflow-y-auto bg-gray-50 dark:bg-slate-900">
          {messages.map((msg, index) => (
            <div key={index} className={`flex items-end gap-2 ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.from === 'ai' && <div className="w-8 h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">AI</div>}
              <div className={`max-w-xs md:max-w-md px-4 py-2 rounded-2xl ${msg.from === 'user' ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-gray-200 text-gray-800 dark:bg-slate-700 dark:text-gray-200 rounded-bl-none'}`}>
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex items-end gap-2 justify-start">
              <div className="w-8 h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">AI</div>
              <div className="max-w-xs md:max-w-md px-4 py-2 rounded-2xl bg-gray-200 dark:bg-slate-700 text-gray-800 dark:text-gray-200 rounded-bl-none">
                <div className="flex items-center space-x-1">
                  <span className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse delay-75"></span>
                  <span className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse delay-150"></span>
                  <span className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse delay-300"></span>
                </div>
              </div>
            </div>
          )}
        </div>
        
        <form onSubmit={handleSendMessage} className="p-4 border-t dark:border-slate-700 flex items-center gap-2">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder="e.g., What is his experience with NLP?"
            className="flex-grow px-4 py-2 border border-gray-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white rounded-full focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
            disabled={isLoading}
          />
          <button type="submit" className="bg-indigo-600 text-white rounded-full p-2 hover:bg-indigo-700 disabled:bg-indigo-300 transition-colors" disabled={isLoading || !userInput.trim()}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-send-horizontal"><path d="m3 3 3 9-3 9 19-9Z"/><path d="M6 12h16"/></svg>
          </button>
        </form>
      </div>
    </div>
  );
};

// Main App Component
const App = () => {
  // Theme state
  const [theme, setTheme] = useState('light');
  const [activeSection, setActiveSection] = useState('home');
  const backgroundCanvasRef = useRef(null); // Ref for the page background canvas

  // State for Project Modal
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  // New state for Chatbot Modal
  const [showChatbot, setShowChatbot] = useState(false);
  
  const openProjectModal = (project) => {
    setSelectedProject(project);
    setShowProjectModal(true);
  };

  const closeProjectModal = () => {
    setShowProjectModal(false);
    setSelectedProject(null);
  };
  
  // Toggle theme function
  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  // Effect to apply theme class to root element
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
  }, [theme]);


  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const heroSection = document.getElementById('home');
    if (!heroSection) return;

    const handleMouseMove = (event) => {
      const { clientX, clientY } = event;
      const { offsetWidth, offsetHeight } = heroSection;
      // Normalize position from -1 to 1
      const x = (clientX / offsetWidth - 0.5) * 2;
      const y = (clientY / offsetHeight - 0.5) * 2;
      setMousePosition({ x, y });
    };

    heroSection.addEventListener('mousemove', handleMouseMove);

    return () => {
      heroSection.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Background Canvas Animation
  useEffect(() => {
    const canvas = backgroundCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    
    const resizeCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = document.documentElement.scrollHeight; // Match full page height
    };
    
    // Use a ResizeObserver to detect content height changes
    const resizeObserver = new ResizeObserver(() => resizeCanvas());
    resizeObserver.observe(document.documentElement);
    
    resizeCanvas();

    const particles = [];
    const particleCount = 300; // Increased particle count for a denser "dust" effect
    
    const baseColor = theme === 'light'
      ? '100, 116, 201' // Indigo RGB for light theme
      : '226, 232, 240'; // Slate RGB for dark theme

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.3, // Slower horizontal speed
            vy: (Math.random() - 0.5) * 0.3, // Slower vertical speed
            radius: Math.random() * 1.5 + 0.2, // Smaller and more varied radius for a "dot" and "dust" look
            color: `rgba(${baseColor}, ${Math.random() * 0.4 + 0.1})`, // Randomized opacity for a more natural feel
        });
    }

    const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
            if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.fill();
        });

        animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
        cancelAnimationFrame(animationFrameId);
        resizeObserver.disconnect();
    };
  }, [theme]); // Rerun effect when theme changes


  return (
    <div className={`min-h-screen bg-gray-100 dark:bg-gray-900 font-inter text-gray-800 dark:text-gray-200 antialiased ${showProjectModal || showChatbot ? 'overflow-hidden' : ''}`}>
      <canvas ref={backgroundCanvasRef} className="fixed inset-0 w-full h-full z-0"></canvas>
      <div className="relative z-10">
      {/* Header/Navigation */}
      <header className="sticky top-0 z-40 bg-purple-200/80 dark:bg-slate-900/80 backdrop-blur-sm shadow-sm">
        <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-4"> {/* Container for name and icons */}
            <a href="#home" className="text-2xl font-bold text-indigo-800 dark:text-indigo-300 rounded-md p-2 hover:bg-indigo-100 dark:hover:bg-slate-800 transition-colors">
              Mohit Chandra
            </a>
            {/* Social Media Icons with pipe separators */}
            <div className="hidden md:flex items-center space-x-2 text-gray-400">
              <a href="https://www.instagram.com/yourusername" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-pink-500 dark:hover:text-pink-500 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.5" y1="6.5" y2="6.5"/></svg>
              </a>
              <span className="text-gray-300 dark:text-gray-600">|</span>
              <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-blue-700 dark:hover:text-blue-500 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
              <span className="text-gray-300 dark:text-gray-600">|</span>
              <a href="https://x.com/yourusername" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor" className="lucide lucide-x-logo"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <span className="text-gray-300 dark:text-gray-600">|</span>
              <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-github"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3.5 0 4.1-1.7 4.1-3.5 0-.9-.3-1.6-.8-2.3.2-.7.6-2 .1-2.7 0 0-1.2-.4-4 .9-1.1-.3-2.3-.3-3.4 0-2.8-1.3-4-.9-4-.9-.5.7-.2 2 .1 2.7-.5.7-.8 1.4-.8 2.3 0 1.8.6 3.5 4.1 3.5-.6.5-1 1.2-1 3.2v4"/></svg>
              </a>
              <span className="text-gray-300 dark:text-gray-600">|</span>
              <a href="https://codolio.com/yourprofile" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-code-2"><polyline points="18 16 22 12 18 8"/><polyline points="6 8 2 12 6 16"/><line x1="10" x2="14" y1="4" y2="20"/></svg>
              </a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <ul className="hidden md:flex space-x-6">
              <li>
                <a
                  href="#about"
                  className="text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition-colors p-2 rounded-md hover:bg-indigo-100 dark:hover:bg-slate-800"
                  onClick={() => setActiveSection('about')}
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#skills"
                  className="text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition-colors p-2 rounded-md hover:bg-indigo-100 dark:hover:bg-slate-800"
                  onClick={() => setActiveSection('skills')}
                >
                  Skills
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className="text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition-colors p-2 rounded-md hover:bg-indigo-100 dark:hover:bg-slate-800"
                  onClick={() => setActiveSection('projects')}
                >
                  Projects
                </a>
              </li>
            </ul>
             <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-gray-700 dark:text-gray-300 hover:bg-indigo-100 dark:hover:bg-slate-700 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-moon-star"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/><path d="M19 3v4"/><path d="M21 5h-4"/></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
              )}
            </button>
            {/* Mobile menu button (simple example) */}
            <div className="md:hidden">
              <button className="text-gray-700 dark:text-gray-300 focus:outline-none">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-menu"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative flex items-center justify-center h-[calc(100vh-64px)] bg-gradient-to-br from-indigo-500/80 to-purple-600/80 backdrop-blur-sm text-white p-8 overflow-hidden rounded-b-lg shadow-lg">
        {/* Movable Background blobs/shapes for modern feel */}
        <div className="absolute top-0 left-0 w-48 h-48 bg-white opacity-10 rounded-full mix-blend-overlay z-10 transition-transform duration-500 ease-out" style={{ transform: `translate(${mousePosition.x * -20}px, ${mousePosition.y * -20}px)` }}></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full mix-blend-overlay z-10 transition-transform duration-500 ease-out" style={{ transform: `translate(${mousePosition.x * 40}px, ${mousePosition.y * 40}px)` }}></div>
        <div className="absolute top-1/4 left-[10%] w-32 h-32 bg-white opacity-10 rounded-full mix-blend-overlay z-10 transition-transform duration-500 ease-out" style={{ transform: `translate(${mousePosition.x * 15}px, ${mousePosition.y * -15}px)` }}></div>
        <div className="absolute bottom-[20%] right-[15%] w-40 h-40 bg-white opacity-10 rounded-full mix-blend-overlay z-10 transition-transform duration-500 ease-out" style={{ transform: `translate(${mousePosition.x * -35}px, ${mousePosition.y * 35}px)` }}></div>
        <div className="absolute top-[60%] left-[40%] w-24 h-24 bg-white opacity-10 rounded-full mix-blend-overlay z-10 transition-transform duration-500 ease-out" style={{ transform: `translate(${mousePosition.x * 25}px, ${mousePosition.y * 25}px)` }}></div>
        <div className="absolute top-[5%] right-[5%] w-56 h-56 bg-white opacity-10 rounded-full mix-blend-overlay z-10 transition-transform duration-500 ease-out" style={{ transform: `translate(${mousePosition.x * -10}px, ${mousePosition.y * -10}px)` }}></div>

        {/* Existing New falling blobs (now with z-index for layering and less opacity) */}
        <div className="absolute top-0 left-[5%] w-20 h-20 bg-white opacity-5 mix-blend-overlay animate-downfall z-10" style={{ animationDuration: '10s', animationDelay: '0s' }}></div>
        <div className="absolute top-0 left-[30%] w-28 h-28 bg-white opacity-5 mix-blend-overlay animate-downfall" style={{ animationDuration: '12s', animationDelay: '2s' }}></div>
        <div className="absolute top-0 left-[60%] w-24 h-24 bg-white opacity-5 mix-blend-overlay animate-downfall" style={{ animationDuration: '9s', animationDelay: '4s' }}></div>
        <div className="absolute top-0 left-[85%] w-20 h-20 bg-white opacity-5 mix-blend-overlay animate-downfall" style={{ animationDuration: '11s', animationDelay: '6s' }}></div>


        <div className="text-center max-w-2xl z-20"> {/* Main content with higher z-index */}
          <img
            src="https://placehold.co/150x150/667EEA/FFFFFF?text=MC" // Replace with your profile picture
            alt="Profile Picture"
            className="w-36 h-36 rounded-full mx-auto mb-6 object-cover border-4 border-white shadow-lg"
            onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/150x150/667EEA/FFFFFF?text=MC"; }}
          />
          <h1 className="text-5xl font-extrabold mb-4 leading-tight">
            Hi, I'm <span className="text-yellow-300">Mohit Chandra</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 font-light">
            A passionate <span className="font-semibold text-yellow-100">Data Scientist</span> transforming data into actionable insights and building intelligent solutions.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center px-8 py-4 bg-yellow-400 text-indigo-900 font-bold text-lg rounded-full shadow-lg hover:bg-yellow-300 transform hover:scale-105 transition-all duration-300 ease-in-out group"
            >
              View My Work
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right ml-2 group-hover:translate-x-1 transition-transform"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </a>
            <a
              href="https://placehold.co/150x150/F0F0F0/000000/pdf?text=Your_CV_Placeholder.pdf"
              download="Mohit_Chandra_CV_Data_Scientist.pdf"
              className="inline-flex items-center px-8 py-4 bg-white text-indigo-900 font-bold text-lg rounded-full shadow-lg hover:bg-gray-200 transform hover:scale-105 transition-all duration-300 ease-in-out group"
            >
              Download CV
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucude-download ml-2 group-hover:translate-y-1 transition-transform"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-blue-50/80 dark:bg-gray-800/80 backdrop-blur-sm">
        <div className="container mx-auto px-8 max-w-4xl">
          <h2 className="text-4xl font-extrabold text-center text-indigo-700 dark:text-indigo-400 mb-12">About Me</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative w-full h-96 md:h-auto min-h-[350px] overflow-hidden flex items-center justify-center">
               <img 
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop" 
                alt="Data Visualization representation" 
                className="rounded-xl shadow-2xl object-cover w-full h-full"
                onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/400x400/E0E7FF/4F46E5?text=Data\nViz"; }}
              />
            </div>
            <div className="text-lg text-gray-800 dark:text-gray-300 leading-relaxed bg-white/50 dark:bg-slate-800/50 p-6 rounded-lg backdrop-blur-sm">
              <p>
                Hello! I'm Mohit, a passionate <strong>Data Scientist</strong> driven by the power of data to solve complex problems and uncover actionable insights. My expertise spans <strong>Mathematics</strong> (Linear Algebra, Statistics, Calculus), <strong>Python</strong>, <strong>SQL</strong>, <strong>Machine Learning</strong>, and <strong>Deep Learning</strong>. I excel in <strong>Data Visualization</strong> using Matplotlib and Seaborn, transforming complex data into clear narratives. My practical experience includes <strong>Pandas</strong>, <strong>NumPy</strong>, and <strong>Natural Language Processing (NLP)</strong>. I'm also proficient with <strong>Git and GitHub</strong> for collaborative development. I'm constantly exploring new advancements and eager to contribute to innovative data initiatives.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-indigo-50/80 dark:bg-gray-800/80 backdrop-blur-sm">
        <div className="container mx-auto px-8 max-w-6xl">
          <h2 className="text-4xl font-extrabold text-center text-indigo-700 dark:text-indigo-400 mb-16">My Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {/* Column 1 */}
            <div className="space-y-10">
              {skillsData.column1.map((category) => (
                <div key={category.title}>
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">{category.title}</h3>
                  <div className="flex flex-wrap gap-3">
                    {category.skills.map((skill) => (
                      <div key={skill.name} className="flex items-center space-x-3 py-3 px-5 bg-white/60 dark:bg-slate-800/60 rounded-full shadow-md backdrop-blur-sm transform hover:-translate-y-1 transition-transform duration-200">
                        <div className="text-indigo-600 dark:text-indigo-400" dangerouslySetInnerHTML={{ __html: skill.icon }}></div>
                        <span className="font-medium text-gray-800 dark:text-gray-200">{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            {/* Column 2 */}
            <div className="space-y-10">
              {skillsData.column2.map((category) => (
                <div key={category.title}>
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">{category.title}</h3>
                  {category.skills && (
                     <div className="flex flex-wrap gap-3">
                        {category.skills.map((skill) => (
                          <div key={skill.name} className="flex items-center space-x-3 py-3 px-5 bg-white/60 dark:bg-slate-800/60 rounded-full shadow-md backdrop-blur-sm transform hover:-translate-y-1 transition-transform duration-200">
                            <div className="text-indigo-600 dark:text-indigo-400" dangerouslySetInnerHTML={{ __html: skill.icon }}></div>
                            <span className="font-medium text-gray-800 dark:text-gray-200">{skill.name}</span>
                          </div>
                        ))}
                    </div>
                  )}
                  {category.subCategories && (
                    <div className="space-y-6">
                      {category.subCategories.map((sub) =>(
                        <div key={sub.title}>
                           <h4 className="text-xl font-semibold text-indigo-700 dark:text-indigo-400 mb-3">{sub.title}</h4>
                           <div className="flex flex-wrap gap-3">
                            {sub.skills.map((skill) => (
                              <div key={skill.name} className="flex items-center space-x-3 py-3 px-5 bg-white/60 dark:bg-slate-800/60 rounded-full shadow-md backdrop-blur-sm transform hover:-translate-y-1 transition-transform duration-200">
                                <div className="text-indigo-600 dark:text-indigo-400" dangerouslySetInnerHTML={{ __html: skill.icon }}></div>
                                <span className="font-medium text-gray-800 dark:text-gray-200">{skill.name}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-purple-50/80 dark:bg-gray-800/80 backdrop-blur-sm">
        <div className="container mx-auto px-8 max-w-5xl">
          <h2 className="text-4xl font-extrabold text-center text-indigo-700 dark:text-indigo-400 mb-12">My Projects</h2>
          <div className="space-y-16">
            {projectsData.map((project, index) => {
              const htmlDescription = project.description.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
              return (
              <div
                key={project.id}
                className="text-center transform hover:scale-[1.01] transition-transform duration-300 cursor-pointer p-6 rounded-2xl hover:bg-white/20 dark:hover:bg-slate-700/50"
                onClick={() => openProjectModal(project)}
              >
                  <div className="flex justify-center mb-4">
                      <div className="text-indigo-600 dark:text-indigo-400" dangerouslySetInnerHTML={{ __html: project.icon.replace('width="48"', 'width="64"').replace('height="48"', 'height="64"') }}></div>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-3">{project.title}</h3>
                  <p className="text-gray-800 dark:text-gray-300 text-lg max-w-3xl mx-auto mb-5" dangerouslySetInnerHTML={{ __html: htmlDescription }}></p>
                  <div className="flex flex-wrap gap-2 justify-center mb-6">
                    {project.techStack.map((tech, i) => (
                      <span key={i} className={`text-sm font-medium px-3 py-1 rounded-full ${project.tagColors[tech] || 'bg-gray-100 text-gray-800'}`}>
                        {tech}
                      </span>
                    ))}
                  </div>
                   <div className="flex justify-center items-center gap-6 mt-4">
                      {project.githubLink && (
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-900 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 font-semibold flex items-center transition-colors text-lg"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-github mr-2"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3.5 0 4.1-1.7 4.1-3.5 0-.9-.3-1.6-.8-2.3.2-.7.6-2 .1-2.7 0 0-1.2-.4-4 .9-1.1-.3-2.3-.3-3.4 0-2.8-1.3-4-.9-4-.9-.5.7-.2 2 .1 2.7-.5.7-.8 1.4-.8 2.3 0 1.8.6 3.5 4.1 3.5-.6.5-1 1.2-1 3.2v4"/></svg>
                          GitHub
                        </a>
                      )}
                      <button className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-bold transition-colors text-lg">
                        Learn More &rarr;
                      </button>
                    </div>
                  {index < projectsData.length - 1 && <hr className="mt-16 border-indigo-200/50 dark:border-slate-700/50 max-w-lg mx-auto" />}
              </div>
            )})}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900/80 dark:bg-slate-900/80 backdrop-blur-sm text-white py-8">
        <div className="container mx-auto px-8 text-center text-gray-400">
          <p className="mb-2">&copy; {new Date().getFullYear()} Mohit Chandra. All rights reserved.</p>
          <p>Designed with <span className="text-red-500">&hearts;</span> using React & Tailwind CSS.</p>
        </div>
      </footer>

      {/* Project Modal */}
      {showProjectModal && (
        <ProjectModal project={selectedProject} onClose={closeProjectModal} />
      )}
      {/* New Chatbot Modal */}
      {showChatbot && (
         <ChatbotModal 
            onClose={() => setShowChatbot(false)} 
            portfolioData={{
                about: "Hello! I'm Mohit, a passionate Data Scientist driven by the power of data to solve complex problems and uncover actionable insights. My expertise spans Mathematics (Linear Algebra, Statistics, Calculus), Python, SQL, Machine Learning, and Deep Learning. I excel in Data Visualization using Matplotlib and Seaborn, transforming complex data into clear narratives. My practical experience includes Pandas, NumPy, and Natural Language Processing (NLP). I'm also proficient with Git and GitHub for collaborative development. I'm constantly exploring new advancements and eager to contribute to innovative data initiatives.",
                projects: projectsData,
                skills: skillsData,
            }}
         />
      )}
       {/* AI Chatbot FAB */}
       <button
        onClick={() => setShowChatbot(true)}
        className="fixed bottom-6 right-6 bg-indigo-600 text-white p-4 rounded-full shadow-lg hover:bg-indigo-700 transform hover:scale-110 transition-all duration-300 ease-in-out z-30 flex items-center gap-2 group"
        aria-label="Open AI chatbot"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bot"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>
        <span className="hidden group-hover:block transition-all">Ask AI ✨</span>
      </button>
      </div>
    </div>
  );
};

export default App;




