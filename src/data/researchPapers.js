export const papers = [
  {
    id: 'qmprot-vqe',
    title: 'Comparing the Performance of Leading VQE Algorithms for Computing Ground-State Energies of Amino Acids',
    shortTitle: 'QMProt VQE benchmark',
    status: '2026 · arXiv preprint',
    authors: 'Sanskriti Shindadkar, Clyde Villacrusis, Jasper Andrews, and Brandon Yan',
    blurb: 'Which quantum circuits estimate amino-acid ground-state energies most reliably when noise, training cost, and accuracy all matter?',
    summary: [
      'We benchmarked variational quantum eigensolvers on amino-acid Hamiltonians from the QMProt dataset. We compared '
        + 'noise resilience, trainability, computational cost, and ground-state energy accuracy across adaptive and fixed '
        + 'circuits.',
    ],
    links: [
      { label: 'Read on arXiv', href: 'https://arxiv.org/abs/2607.02620' },
      { label: 'View code on GitHub', href: 'https://github.com/sanskriti-ss/qmprot_gse' },
    ],
  },
  {
    id: 'protein-ligand-binding',
    title: 'Investigating Impact of Quantum Ansatz Complexity in Quantum Hybrid Fusion Models to Estimate Protein-Ligand Binding Energy',
    shortTitle: 'Protein–ligand binding',
    status: '2026 · NeurIPS SaTQuML workshop poster paper',
    authors: 'Sanskriti Shindadkar, Clyde Villacrusis, Manvi Agrawal, Karen Mosayan, Hayk Gargaloyan, and Nachiket Joshi',
    blurb: 'Can a more complex quantum circuit help predict how strongly a small molecule binds to a protein?',
    summary: [
      'We studied whether increasing quantum circuit complexity improves protein–ligand binding energy predictions. The '
        + 'hybrid model combined features from two classical neural networks with quantum layers to estimate binding energy.',
    ],
    links: [
      { label: 'Read on OpenReview (PDF)', href: 'https://openreview.net/pdf?id=vmma8SnJh6' },
      { label: 'View workshop program', href: 'https://satquml.github.io/' },
      { label: 'View code on GitHub', href: 'https://github.com/sanskriti-ss/bindingaffinity' },
    ],
  },
  {
    id: 'taglish-morphology',
    title: '[Morphology] Taglish: A Mixed-Code Language of English and Tagalog',
    shortTitle: 'Taglish morphology',
    status: 'Linguistics Class Research Paper',
    blurb: 'The Taglish phrase “nag-te-text” shows how English verbs take on Tagalog affixes and sound patterns in everyday speech.',
    summary: [
      'Taglish: a mixture of two languages consisting of English and Tagalog, is a convenient way of speaking both '
        + 'languages, especially in Luzon. It was first introduced in the early 20th century when Americans brought English '
        + 'into Metro Manila, bringing Filipinos together to speak such a mixed language that was easier to converse in on a '
        + 'daily basis. For instance, Taglish sentences can be like may nag-te-text ba diyan, which means “is there anyone '
        + 'texting there?”. Notice how half of the word text, i.e. “te” is copied and is inserted between the Tagalog '
        + 'transitive affix nag and the English verb text. This is known as reduplication, where a part or whole of a base is '
        + 'copied and inserted into the right or left of it.',
      'In addition, Tagalog is a gender-neutral language with a VSO order(Verb-Subject-Object), unlike English which is '
        + 'an SVO language. Attaching Tagalog inflectional/derivational morpheme(s) into an English sentence or vice versa is '
        + 'what this research paper is going to explain the phenomenon of what happens to the morphological structure of '
        + 'Taglish. Investigating the Taglish phenomenon will not only help us in understanding the sociolinguistic '
        + 'background on why and how a bilingual Filipino code switches all the time, it will also help in determining how '
        + 'the morphological structure of Taglish influences their proficiency in either languages.',
    ],
    links: [
      { label: 'Read the paper on GitHub (PDF)', href: 'https://github.com/Clyde0513/Morphology-Paper/blob/main/Complete%20Paper_%20Morphology%20Research%20on%20Taglish.pdf' },
    ],
  },
  {
    id: 'web-agent-privacy',
    title: 'Attack to LLM-based Web Agent to cause PII Leakage/Phishing/Malicious Behavior',
    shortTitle: 'LLM web-agent privacy',
    status: 'Class Research Paper',
    blurb: 'What protections keep browser-based AI assistants from accidentally exposing personal information as they carry out tasks on websites?',
    summary: [
      'This report examines privacy risks for large language model agents acting on websites and assesses protections '
        + 'against unintended disclosure of personal information.',
    ],
    links: [
      { label: 'View the project on GitHub', href: 'https://github.com/Clyde0513/Attack-To-WebAgents/tree/main' },
    ],
  },
  {
    id: 'hand-gesture-classification',
    title: 'Dynamic Hand Gesture Classification',
    shortTitle: 'Hand gesture classification',
    status: 'Class Research Paper',
    blurb: 'Three deep learning approaches track hand motion over time to distinguish gestures that look alike in a single frame.',
    summary: [
      'Hand gestures are a form of non-verbal communication that conveys information and emotion through the motion of '
        + 'hands. This has significant applications in human-computer interfaces; hand gesture recognition systems can '
        + 'implement touchless systems, sign language translation, or assist the impaired. One of the challenges in hand '
        + 'gesture recognition is the processing of a dynamic hand gesture (DHG). Unlike static hand gestures, which convey '
        + 'information through the basic pose of the hand, DHGs communicate information through both spatial and temporal '
        + 'dimensions of the hand pose. Thus, any system that processes DHGs must contain the context of recently seen '
        + 'movements to formulate a hand gesture classification, disregard any invalid or unrecognized hand gestures over a '
        + 'data stream, and achieve computational performance such that classification can be performed in a real-time '
        + 'setting.',
      'In recent years, deep learning techniques have achieved human-like accuracy in DHG classification. These '
        + 'techniques have all taken both spatial and temporal information into account, but vary widely in methodology. This '
        + 'report will highlight three different deep learning architectures that classify dynamic hand gestures. The first '
        + 'model builds upon previous Recurrent Neural Networks to create a Recurrent 3D Convolutional Neural Network to '
        + 'encode both spatial and temporal states for the classification of DHGs. The second model uses Google’s Mediapipe '
        + 'to extract landmarks of the user’s hand to create a more accurate classification. The third model is a hybrid deep '
        + 'learning model that obtains high-level features with ImageNet, ResNet50v2, and Mediapipe to increase dynamic hand '
        + 'recognition accuracy.',
    ],
    links: [
      { label: 'Read the UCLA report', href: 'https://ucladeepvision.github.io/CS163-Projects-2024Fall/2024/12/13/team43-hand-gesture-classification.html#overview' },
    ],
  },
];
