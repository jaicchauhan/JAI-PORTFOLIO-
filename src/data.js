// ============================================================
// ALL SITE CONTENT LIVES HERE.
// To add a new project later: just add an object to `projects`
// at the bottom of this file. Nothing else needs to change.
// ============================================================

export const education = {
  school: "Raffles Institution",
  period: "Jan 2019 – Dec 2024",
  qualification: "Cambridge GCE 'A'-Level Examinations, Singapore",
  grades: "AAAAAAA — 90/90 Rank Points (7 Distinctions)",
  highlights: [
    "Historical & Strategic Affairs Society",
    "Business Leaders Programme",
    "Special Olympics Trainer",
    "EAGLES Award",
    "SINDA Excellence Award",
    "Raffles Historical and Strategic Affairs Society",
    "Raffles Softball — National School Games B Division Champions",
    "Singapore Schools Sports Council Colours Award",
    "Raffles Publication Vice Chairperson",
    "Raffles School Award",
    "Raffles Merit Award",
    "Peer Support Leader",
    "Promethean Leadership Camp",
  ],
};

export const certifications = [
  {
    name: "ISC2 Certified in Cybersecurity (CC)",
    issuer: "ISC2",
    skills: [
      "Cybersecurity Fundamentals",
      "Network Security",
      "Access Control",
      "Security Operations",
      "Incident Response",
      "Risk Management",
      "Business Continuity & Disaster Recovery",
    ],
  },
  {
    name: "Full-Stack Development with AI",
    issuer: "National University of Singapore (NUS)",
    skills: [
      "Full-Stack Development",
      "Web Application Development",
      "MERN Stack",
      "React.js",
      "Node.js",
      "Express.js",
      "Django",
      "Flask",
      "JavaScript",
      "HTML",
      "CSS",
      "Python",
      "SQL",
      "SQLite",
      "MongoDB",
      "REST APIs",
      "API Integration",
      "API Testing",
      "Postman",
      "CDN",
      "Cloud Computing",
      "AWS",
      "Microsoft Azure",
      "Cloud Deployment",
      "Render",
      "Vercel",
      "CI/CD",
      "Docker",
      "Generative AI",
      "LLM Applications",
      "Machine Learning",
      "Deep Learning (ANN, RNN, LSTM)",
      "Natural Language Processing (NLP)",
      "Retrieval-Augmented Generation (RAG)",
      "AI Chatbot Development",
      "Prompt Engineering",
      "AI Integration",
    ],
  },
  {
    name: "Bootstrap Certification",
    issuer: "Scrimba",
    skills: [
      "Bootstrap 5",
      "Responsive Web Design",
      "Mobile-First Development",
      "CSS Flexbox & Grid",
      "UI Components",
      "HTML",
      "CSS",
    ],
  },
  {
    name: "Introduction to SQL for BigQuery and Cloud SQL",
    issuer: "Google Cloud",
    skills: [
      "SQL",
      "Google BigQuery",
      "Cloud SQL",
      "Data Querying",
      "Database Management",
      "Google Cloud Platform (GCP)",
    ],
  },
  {
    name: "AWS Certified AI Practitioner (AIF-C01)",
    issuer: "Amazon Web Services",
    skills: [
      "AWS Cloud",
      "AI & ML Fundamentals",
      "Amazon Bedrock",
      "Amazon SageMaker",
      "Generative AI on AWS",
      "Prompt Engineering",
      "Responsible AI",
      "AI Security & Governance",
    ],
  },
  {
    name: "Attention Mechanism",
    issuer: "Google Cloud",
    skills: [
      "Attention Mechanisms",
      "Sequence-to-Sequence Models",
      "Encoder-Decoder Architecture",
      "Neural Machine Translation",
      "Deep Learning",
    ],
  },
  {
    name: "Transformer Models and BERT",
    issuer: "Google Cloud",
    skills: [
      "Transformer Architecture",
      "BERT",
      "Self-Attention",
      "Natural Language Processing (NLP)",
      "Text Classification",
      "Transfer Learning",
    ],
  },
  {
    name: "Deep Learning for Computer Vision",
    issuer: "MathWorks",
    skills: [
      "Computer Vision",
      "Convolutional Neural Networks (CNNs)",
      "Image Classification",
      "Transfer Learning",
      "MATLAB",
      "Deep Learning Toolbox",
    ],
  },
  {
    name: "Deep Learning for Object Detection",
    issuer: "MathWorks",
    skills: [
      "Object Detection",
      "YOLO",
      "R-CNN",
      "Bounding Box Regression",
      "Image Processing",
      "MATLAB",
    ],
  },
  {
    name: "Advanced Deep Learning Techniques for Computer Vision",
    issuer: "MathWorks (Coursera)",
    skills: [
      "Semantic Segmentation",
      "Instance Segmentation",
      "GANs",
      "Anomaly Detection",
      "Advanced CNN Architectures",
      "Model Optimization",
      "MATLAB",
    ],
  },
];

// ============================================================
// PROJECTS — add new projects here. Copy this template:
//
// {
//   name: "My Cool Project",
//   tagline: "One-line description",
//   description: "Longer description of what it does and why.",
//   tech: ["React", "Node.js", "MongoDB"],
//   link: "https://github.com/you/repo",   // optional
//   demo: "https://myproject.vercel.app",  // optional
// },
// ============================================================
// Projects with a `slug` + `details` get their own page at /projects/<slug>.
// Projects without a slug just render as a plain card.
export const projects = [
  {
    slug: "asl-fingerspelling",
    name: "ASL Fingerspelling Recognition",
    tagline: "90.8% accuracy CNN via ResNet transfer learning",
    description:
      "A convolutional neural network that classifies the 24 static letters of the American Sign Language alphabet from photos, fine-tuned from a pretrained ResNet for deployment on a low-cost, CPU-only embedded device.",
    tech: [
      "Deep Learning",
      "Transfer Learning",
      "ResNet",
      "CNN",
      "Computer Vision",
      "MATLAB",
      "Adam Optimizer",
      "Embedded AI",
    ],
    stats: [
      { value: "90.8%", label: "Validation accuracy" },
      { value: "24", label: "ASL letter classes" },
      { value: "4m 27s", label: "Training time (single CPU)" },
      { value: "15/24", label: "Classes recognized perfectly" },
    ],
    details: [
      {
        heading: "Abstract",
        paragraphs: [
          "This project documents the design, training, and iterative optimization of a convolutional neural network (CNN) for classifying the 24 static letters of the American Sign Language (ASL) fingerspelling alphabet (A–Y, excluding the dynamic letters J and Z). An initial custom CNN trained from scratch failed to converge reliably: with thousands of randomly initialized parameters and a limited training corpus, the model exhibited unstable loss behavior and poor generalization.",
          "The architecture was therefore replaced with a transfer-learning pipeline built on a ResNet backbone pretrained on ImageNet, with the final fully connected layer re-specified for the 24-class task. After systematic hyperparameter tuning — reducing the initial learning rate, extending the epoch budget, adding L2 regularization, and adjusting validation frequency — the fine-tuned network reached 90.8% accuracy (218/240) on a held-out validation set, training in under five minutes on a single CPU. Residual errors concentrate in visually adjacent handshapes (M/N/S/T, V/W), consistent with known ambiguities in fingerspelling recognition.",
        ],
      },
      {
        heading: "Introduction",
        paragraphs: [
          "Fingerspelling is a core component of American Sign Language, used for proper nouns, technical vocabulary, and words without dedicated signs. An automatic fingerspelling recognizer — a camera-based system that maps a handshape image to its corresponding letter — has direct accessibility applications, from real-time transcription aids to educational tools for ASL learners.",
          "Two constraints shaped this project beyond raw accuracy. First, training data was limited, ruling out the data-hungry regime in which deep networks trained from scratch excel. Second, the intended deployment target is a small, inexpensive embedded device with CPU-only inference, so model size and per-frame latency were treated as first-class design criteria alongside classification accuracy.",
        ],
      },
      {
        heading: "Dataset",
        paragraphs: [
          "The dataset consists of RGB photographs of ASL handshapes for the 24 static letters, captured from multiple signers against varied real-world backgrounds — plain walls, wood paneling, patterned upholstery, and high-contrast colored surfaces — under differing lighting conditions and camera angles. This variability was deliberate: a recognizer trained only on clean, uniform backgrounds fails to generalize to the cluttered scenes an embedded camera actually observes.",
          "Images were resized to the input resolution expected by the pretrained backbone, and the data was partitioned into training and validation splits, stratified by class. The validation set contains 240 images — 10 per class — and was excluded from all weight updates. Training data was shuffled every epoch to avoid bias toward the composition of the initial mini-batches.",
        ],
        images: [
          {
            src: "/asl/fig1-dataset.jpg",
            caption:
              "Fig. 1 — Representative training samples for the letters A (top) and B (bottom), photographed across multiple signers, skin tones, backgrounds, lighting conditions, and camera angles.",
          },
        ],
      },
      {
        heading: "Methodology",
        paragraphs: [
          "Baseline — custom CNN from scratch: the first modeling attempt was a custom CNN trained from random initialization. This underperformed: with thousands of trainable parameters and comparatively few training images, the network had insufficient data to learn general low-level visual primitives and task-specific decision boundaries simultaneously. Symptoms included erratic, non-plateauing loss curves and a large gap between training and validation performance — the classic signature of a model memorizing a small dataset.",
          "Transfer learning with a pretrained ResNet: a ResNet backbone pretrained on ImageNet already encodes a rich hierarchy of visual features — early layers detect edges and color gradients, intermediate layers compose them into textures and parts — so the network does not need to rediscover these primitives from scratch. Residual (skip) connections additionally stabilize gradient flow, making fine-tuning well-behaved even at small dataset scale. The final fully connected layer was replaced with a new 24-unit layer, and all layers were fine-tuned end-to-end on the ASL data.",
          "Training used the Adam optimizer with a constant initial learning rate of 0.001, 30 epochs (90 iterations), shuffling every epoch, validation roughly twice per epoch, L2 regularization enabled, and the best-validation-loss checkpoint returned as the output network. The full run completed in 4 minutes 27 seconds on a single CPU.",
        ],
      },
      {
        heading: "Training Dynamics & Hyperparameter Tuning",
        paragraphs: [
          "The final model was reached iteratively, using the training-progress plot as the primary diagnostic instrument. Early runs showed a pronounced spike in validation loss within the first epochs — loss rising sharply before recovering — indicating the effective learning rate was too high: the optimizer was overshooting minima rather than descending into them. Because the loss landscape of a deep network is high-dimensional and non-convex, an oversized step can throw the optimizer between basins of attraction entirely.",
          "Four adjustments resolved these pathologies: the learning rate was lowered to 0.001, the epoch budget was raised to 30 after earlier runs terminated while validation loss was still decreasing, L2 regularization was enabled to shrink the generalization gap, and validation frequency was tuned to roughly twice per epoch with the returned network pinned to the best-validation-loss checkpoint. In the final run, training loss fell from 4.3 to near zero within the first 20 iterations and validation loss settled at approximately 0.25 by iteration 35, remaining flat through iteration 90.",
        ],
        images: [
          {
            src: "/asl/fig2-training.jpg",
            caption:
              "Fig. 2 — Training progress of the final fine-tuning run (MATLAB). Training loss (blue) and validation loss (orange) over 90 iterations; the marker is the best-validation-loss checkpoint. Elapsed: 4 min 27 s on a single CPU.",
          },
          {
            src: "/asl/fig3-learning-rate.jpg",
            caption:
              "Fig. 3 — Effect of learning rate on gradient descent: a well-chosen rate descends smoothly (A); too high a rate overshoots and oscillates (B) — the behavior seen in early runs. Adapted from Krittanawong et al.",
          },
          {
            src: "/asl/fig4-loss-surface.png",
            caption:
              "Fig. 4 — A non-convex objective surface with global and local extrema. Deep-network loss landscapes are high-dimensional analogues, which is why step size determines which basin the optimizer settles into.",
          },
        ],
      },
      {
        heading: "Results & Error Analysis",
        paragraphs: [
          "On the 240-image held-out validation set, the fine-tuned network classified 218 images correctly — 90.8% overall accuracy. Nineteen of the 24 classes achieved 90–100% per-class accuracy, and 15 classes were recognized perfectly.",
          "Errors were not uniformly distributed; they concentrated in structurally similar handshapes: M was confused with N and S; T with A, N, and S (the closed-fist letters M, N, S, T differ only in thumb position); X with C and D (a hooked index finger resembles partially curved shapes at some angles); P suffered from camera-angle sensitivity; and V was confused with W (two vs. three extended fingers collapse at low resolution).",
          "These confusions mirror those reported throughout the fingerspelling-recognition literature. That the model's errors are semantically structured — rather than scattered randomly across the label space — suggests it has learned genuine handshape geometry, and that the remaining headroom lies in resolution, viewpoint diversity, and per-class data volume rather than in model capacity.",
        ],
        images: [
          {
            src: "/asl/fig5-confusion.jpg",
            caption:
              "Fig. 5 — Confusion matrix for the 24-class validation set (10 images per class). Diagonal entries are correct; misclassifications cluster among visually similar handshapes — notably M/N/S/T and V/W.",
          },
        ],
      },
      {
        heading: "Deployment: Latency & Model Footprint",
        paragraphs: [
          "The target platform is a small, low-cost embedded device performing CPU-only inference on a live camera feed, so model selection weighed parameter count and multiply–accumulate cost alongside accuracy. Candidates: ResNet-50 (~25.6M params, ~4.1 GFLOPs — heavy for CPU-only inference), ResNet-18 (~11.7M params, ~1.8 GFLOPs — strong accuracy/latency balance, selected), MobileNetV2 (~3.5M params — lightest, a candidate for future compression), and SqueezeNet (~1.2M params — small footprint but lower accuracy ceiling).",
          "A compact residual network retains the transfer-learning benefits and training stability of the ResNet family at roughly 2× lower compute than ResNet-50, while avoiding the accuracy ceiling of the smallest mobile architectures on fine-grained handshape distinctions. Standard post-training compression (8-bit quantization, channel pruning) offers a further 2–4× latency reduction path if the embedded target demands it, typically at negligible accuracy cost.",
        ],
      },
      {
        heading: "Limitations & Future Work",
        paragraphs: [
          "The current system addresses only the 24 static letters; extending to J and Z requires temporal modeling over video (e.g., a lightweight recurrent head or a temporal-shift architecture). The dominant confusion cluster (M/N/S/T) argues for targeted data collection — more closed-fist samples across viewpoints — and higher input resolution around the thumb region, potentially via a hand-detection crop stage. On the deployment side, on-device benchmarking of quantized variants against the measured frame budget is the natural next step, along with evaluation on continuous video rather than isolated frames.",
        ],
      },
      {
        heading: "Conclusion",
        paragraphs: [
          "This project demonstrates a complete, deliberately engineered path from a failed from-scratch baseline to a deployable fingerspelling classifier: diagnosing data insufficiency, substituting transfer learning on a pretrained residual backbone, reading training-curve pathologies to drive hyperparameter corrections, and selecting the final architecture against explicit latency and footprint constraints rather than accuracy alone. The resulting model attains 90.8% validation accuracy across 24 classes with errors confined to well-understood visually adjacent handshapes, trains in minutes on commodity CPU hardware, and leaves a clear, quantified roadmap toward embedded real-time deployment.",
        ],
      },
    ],
  },
  {
    name: "BlindSense",
    tagline: "Computer-vision headband for the visually impaired",
    description:
      "A robotics startup I founded: a wearable headband that uses computer vision to detect obstacles and guides the wearer with directional haptic feedback. Won a $1,000 competition prize.",
    tech: ["Computer Vision", "Robotics", "Embedded AI", "Haptic Feedback", "Hardware"],
    demo: "https://blind-sense.vercel.app",
  },
  {
    name: "Artemose",
    tagline: "Agentic AI workflows for SMEs",
    description:
      "My company, Artemose Pte Ltd, builds agentic AI workflows that automate operations for small and medium businesses. Serving several clients, raising VC funding, and expanding to San Francisco and then Vietnam.",
    tech: ["Agentic AI", "LLM Applications", "Workflow Automation", "AI Integration"],
  },
  // Add your next project above this line ^
];

// ============================================================
// EXPERIENCE — internships, ventures and work
// ============================================================
export const experience = [
  {
    role: "Founder",
    org: "Artemose Pte Ltd",
    period: "Present",
    points: [
      "Building agentic AI workflows for SMEs, with several clients",
      "Raising VC funding",
      "Expanding to San Francisco, then Vietnam",
    ],
  },
  {
    role: "3rd Sergeant, Republic of Singapore Navy",
    org: "National Service",
    period: "Jan 2025 – Nov 2026",
    points: [
      "Started as a 42 SAR reconnaissance recruit, then Specialist Cadet School (Infantry) and Military Police training",
      "3rd Sergeant in the Navy's 9th Flotilla, leading a platoon of 42 on sea security missions",
      "The only sergeant selected to lead Rangers and special forces troops on an overseas deployment, and the youngest on the boat",
      "Trained my men on weapon systems and naval skills",
      "Master Trainer award",
    ],
  },
  {
    role: "Founder",
    org: "BlindSense (robotics startup)",
    period: "Startup",
    points: [
      "Built a computer-vision headband for the visually impaired with directional haptic feedback",
      "Won a $1,000 competition prize",
    ],
    link: "https://blind-sense.vercel.app",
  },
  {
    role: "Partnerships & Operations Intern",
    org: "Reactor School",
    period: "Internship",
    points: [
      "Built partnerships with universities, schools and investors",
      "Designed policy sandbox scenarios and led discussion with senior ASEAN officials at the MRANTI x Datasphere ASEAN AI Summit",
      "Led partnerships for the 2026 Singapore–India Hackathon (120 participants, with SMU IIE), bringing in both countries' education ministers",
    ],
  },
  {
    role: "Private Tutor",
    org: "Math & Science",
    period: "~3 years",
    points: [
      "Taught 4 students for PSLE and O-Levels",
      "Wrote custom notes for each student",
      "Took one student, Xavier, from failing to top of his class",
    ],
  },
];
