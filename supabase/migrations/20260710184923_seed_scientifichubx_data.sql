/*
# ScientificHubX - Seed Data
Populates categories, authors, posts, scholarships, and internships with sample content.
*/

-- SEED CATEGORIES
INSERT INTO categories (name, slug, description, color, icon, type) VALUES
  ('Bioinformatics', 'bioinformatics', 'Computational analysis of biological data', '#2563EB', 'dna', 'blog'),
  ('Biotechnology', 'biotechnology', 'Applied biological science and technology', '#10B981', 'flask', 'blog'),
  ('AI in Healthcare', 'ai-healthcare', 'Artificial intelligence applications in medicine', '#7C3AED', 'brain', 'blog'),
  ('Genomics', 'genomics', 'Study of genomes and genetic material', '#0891B2', 'dna', 'blog'),
  ('Drug Discovery', 'drug-discovery', 'Pharmaceutical research and drug development', '#DC2626', 'pill', 'blog'),
  ('Research Writing', 'research-writing', 'Scientific writing and publication guides', '#D97706', 'pen', 'blog'),
  ('Python for Biology', 'python-biology', 'Programming for biological sciences', '#059669', 'code', 'blog'),
  ('Data Science', 'data-science', 'Data analysis and machine learning in science', '#2563EB', 'chart', 'blog'),
  ('Molecular Biology', 'molecular-biology', 'Study of biological activity at molecular level', '#BE185D', 'dna', 'blog'),
  ('Proteomics', 'proteomics', 'Large-scale study of proteins', '#0369A1', 'flask', 'blog'),
  ('Fully Funded', 'fully-funded', 'Full scholarship coverage', '#10B981', 'star', 'scholarship'),
  ('PhD Scholarships', 'phd-scholarships', 'Doctoral research scholarships', '#2563EB', 'graduation', 'scholarship'),
  ('Masters Scholarships', 'masters-scholarships', 'Postgraduate scholarships', '#7C3AED', 'book', 'scholarship'),
  ('Undergraduate Scholarships', 'undergraduate-scholarships', 'Bachelor degree scholarships', '#0891B2', 'academic', 'scholarship')
ON CONFLICT (slug) DO NOTHING;

-- SEED AUTHORS
INSERT INTO authors (name, slug, email, bio, avatar_url, role) VALUES
  ('ScientificHubX Team', 'scientifichubx-team', 'team@scientifichubx.com', 'The editorial team at ScientificHubX, dedicated to empowering future scientists through quality content.', 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg', 'admin'),
  ('Dr. Sarah Ahmed', 'dr-sarah-ahmed', 'sarah@scientifichubx.com', 'Computational biologist and science communicator with expertise in genomics and bioinformatics.', 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg', 'editor'),
  ('Dr. James Carter', 'dr-james-carter', 'james@scientifichubx.com', 'Biotech researcher specializing in drug discovery and AI-driven medical research.', 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg', 'author')
ON CONFLICT (slug) DO NOTHING;

-- SEED TAGS
INSERT INTO tags (name, slug, color) VALUES
  ('CRISPR', 'crispr', '#DC2626'),
  ('Machine Learning', 'machine-learning', '#2563EB'),
  ('Python', 'python', '#10B981'),
  ('Genomics', 'genomics-tag', '#0891B2'),
  ('Research', 'research', '#D97706'),
  ('Scholarship Guide', 'scholarship-guide', '#7C3AED'),
  ('PhD', 'phd', '#BE185D'),
  ('Bioinformatics', 'bioinformatics-tag', '#059669'),
  ('Deep Learning', 'deep-learning', '#2563EB'),
  ('Drug Discovery', 'drug-discovery-tag', '#DC2626')
ON CONFLICT (slug) DO NOTHING;

-- SEED POSTS
INSERT INTO posts (title, slug, excerpt, content, featured_image, status, featured, trending, views, reading_time, published_at)
VALUES
(
  'Introduction to Bioinformatics: A Complete Guide for Beginners',
  'intro-bioinformatics-complete-guide',
  'Discover the fundamentals of bioinformatics — from sequence analysis to protein structure prediction. This guide walks you through core concepts every aspiring bioinformatician should know.',
  '# Introduction to Bioinformatics

Bioinformatics is an interdisciplinary field that develops methods and software tools for understanding biological data. It combines biology, computer science, mathematics, and statistics.

## What is Bioinformatics?

At its core, bioinformatics is about making sense of the enormous amounts of data produced by modern biological research. From DNA sequences to protein structures, the field has transformed our understanding of life itself.

## Core Concepts

### Sequence Analysis
DNA sequencing technologies generate vast data requiring sophisticated computational tools. Sequence alignment, assembly, and annotation form the foundation of bioinformatics workflows.

### Protein Structure Prediction
Understanding protein 3D structures is crucial for drug discovery and understanding disease mechanisms. Tools like AlphaFold have revolutionized this area.

## Essential Tools

- **BLAST** - Basic Local Alignment Search Tool
- **Biopython** - Python tools for computational molecular biology  
- **Galaxy** - Open web-based platform for data-intensive biomedical research
- **GATK** - Genome Analysis Toolkit for variant discovery

## Getting Started

1. Learn Python programming
2. Explore biological databases (NCBI, UniProt, PDB)
3. Take online bioinformatics courses
4. Practice with public datasets

Bioinformatics opens doors to exciting careers in genomics, drug discovery, personalized medicine, and agricultural biotechnology.',
  'https://images.pexels.com/photos/3825578/pexels-photo-3825578.jpeg',
  'published', true, true, 1247, 8,
  now() - interval '3 days'
),
(
  'Top 10 Fully Funded PhD Scholarships for 2025',
  'top-phd-scholarships-2025',
  'Explore the most prestigious fully funded PhD scholarships available for international students in 2025. From DAAD to Chevening, find your perfect opportunity.',
  '# Top 10 Fully Funded PhD Scholarships for 2025

Finding the right PhD scholarship can transform your research career. Here are the most prestigious opportunities available this year.

## 1. DAAD Research Grants — Germany
The German Academic Exchange Service offers extensive funding covering monthly stipend, travel, and health insurance for doctoral students.

## 2. Fulbright Program — USA
One of the most prestigious exchange programs in the world, offering full funding for Master''s and PhD studies at US universities.

## 3. Chevening Scholarships — UK
Fully funded awards from the UK government for one-year master''s degrees, with exceptional alumni networks.

## 4. CSC Scholarship — China
The Chinese Scholarship Council provides generous funding for doctoral studies at top Chinese universities.

## 5. Commonwealth Scholarships — UK
Available to citizens of developing Commonwealth countries for postgraduate study in the UK.

## How to Apply

Start early, tailor your research proposal, secure strong recommendation letters, and practice your interview skills. Each scholarship has unique requirements, so read guidelines carefully.',
  'https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg',
  'published', true, true, 3521, 6,
  now() - interval '1 day'
),
(
  'Python for Biology: Getting Started with Biopython',
  'python-biology-biopython-guide',
  'Learn how to use Python and Biopython for biological data analysis. This hands-on tutorial covers sequence manipulation, BLAST searches, and phylogenetic analysis.',
  '# Python for Biology: Getting Started with Biopython

Python has become the go-to programming language for computational biology. Biopython provides powerful tools for working with biological sequences, structures, and databases.

## Installation

```bash
pip install biopython
```

## Working with Sequences

```python
from Bio.Seq import Seq
my_seq = Seq("ATGATCAAGCTG")
print(my_seq.complement())
print(my_seq.transcribe())
print(my_seq.translate())
```

## Parsing FASTA Files

```python
from Bio import SeqIO
for record in SeqIO.parse("sequences.fasta", "fasta"):
    print(record.id, len(record.seq))
```

## Running BLAST Searches

```python
from Bio.Blast import NCBIWWW, NCBIXML
result = NCBIWWW.qblast("blastn", "nt", "ATGCGATCGATCG")
blast_records = NCBIXML.parse(result)
```

## Next Steps
- Explore structural bioinformatics with Bio.PDB
- Learn sequence alignment algorithms
- Analyze genomic variants with BioPython tools',
  'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg',
  'published', false, false, 876, 10,
  now() - interval '5 days'
),
(
  'AI in Healthcare: How Machine Learning is Transforming Medicine',
  'ai-healthcare-machine-learning-medicine',
  'From disease diagnosis to drug discovery, artificial intelligence is revolutionizing healthcare. Explore the latest breakthroughs and what they mean for the future of medicine.',
  '# AI in Healthcare: How Machine Learning is Transforming Medicine

Artificial intelligence is fundamentally changing healthcare, offering unprecedented opportunities for improved diagnosis, treatment, and patient outcomes.

## AI-Powered Diagnostics

Machine learning algorithms can detect diseases like cancer from medical images with accuracy rivaling specialist physicians. Deep learning models trained on millions of medical scans identify subtle patterns invisible to the human eye.

## Drug Discovery Acceleration

AI dramatically shortens the drug discovery pipeline. AlphaFold''s protein structure predictions have opened new avenues for identifying drug targets. Companies are now using reinforcement learning to design novel molecular compounds.

## Predictive Medicine

By analyzing vast patient data — genetics, lifestyle, environment — AI predicts disease risk before symptoms appear. This enables truly preventive healthcare.

## Natural Language Processing in Clinical Notes

NLP extracts insights from unstructured clinical notes, enabling population health studies at unprecedented scale.

## Challenges Ahead

- Data privacy and security
- Model interpretability (explainable AI)
- Regulatory approval pathways
- Health equity and bias mitigation',
  'https://images.pexels.com/photos/8376232/pexels-photo-8376232.jpeg',
  'published', true, true, 2890, 7,
  now() - interval '2 days'
),
(
  'CRISPR-Cas9: Revolutionizing Gene Editing in Modern Science',
  'crispr-cas9-gene-editing-guide',
  'CRISPR-Cas9 has transformed biological research, offering a precise, cost-effective method for editing genomes. Learn how this revolutionary technology works and its applications.',
  '# CRISPR-Cas9: Revolutionizing Gene Editing

CRISPR-Cas9 is a revolutionary genome editing technology that allows scientists to edit DNA sequences with unprecedented precision.

## How CRISPR Works

The system uses a guide RNA (gRNA) to direct the Cas9 protein to a specific location in the genome. The Cas9 enzyme then makes a double-strand break in the DNA.

## Applications

### Disease Research
Scientists use CRISPR to create disease models, understanding genetic basis of cancers, neurological disorders, and rare diseases.

### Therapeutic Development
Clinical trials are underway for sickle cell disease, certain cancers, and inherited blindness.

### Agricultural Improvement
CRISPR is being used to develop disease-resistant crops, improve nutritional content, and enhance yield.

## Ethical Considerations
The technology raises profound ethical questions about germline editing, equity of access, and the long-term consequences of altering the human genome.',
  'https://images.pexels.com/photos/2280547/pexels-photo-2280547.jpeg',
  'published', false, true, 1654, 9,
  now() - interval '7 days'
),
(
  'How to Write a Winning Research Proposal',
  'how-to-write-research-proposal',
  'A well-crafted research proposal is the foundation of your academic journey. Learn the essential components, writing strategies, and common mistakes to avoid.',
  '# How to Write a Winning Research Proposal

A research proposal demonstrates your ability to conduct independent scientific research. Here is a comprehensive guide to crafting one that stands out.

## Essential Components

### 1. Title
Clear, concise, and descriptive of your research focus.

### 2. Abstract (250-300 words)
Summarize your entire proposal — background, objectives, methodology, and significance.

### 3. Introduction and Background
Provide context, establish the problem, and review relevant literature.

### 4. Research Objectives
State clear, measurable, and achievable research goals.

### 5. Methodology
Describe your research design, data collection methods, and analysis approach.

### 6. Timeline
Realistic breakdown of activities across your research period.

### 7. Budget Justification
Detail all costs with clear rationale.

## Writing Tips

- Write for a non-specialist reviewer
- Be specific about your contribution to the field
- Show awareness of limitations
- Proofread meticulously',
  'https://images.pexels.com/photos/6964103/pexels-photo-6964103.jpeg',
  'published', false, false, 432, 7,
  now() - interval '10 days'
)
ON CONFLICT (slug) DO NOTHING;

-- SEED SCHOLARSHIPS
INSERT INTO scholarships (title, slug, description, host_country, host_university, funding_type, degree_level, deadline, benefits, requirements, official_link, featured_image, featured, status, views)
VALUES
(
  'DAAD Research Grants for Doctoral Candidates 2025',
  'daad-research-grants-doctoral-2025',
  'The German Academic Exchange Service (DAAD) offers research grants for doctoral candidates and young researchers to carry out research projects in Germany, one of the world''s leading research destinations.',
  'Germany',
  'Multiple German Universities',
  'fully_funded',
  'phd',
  '2025-10-15',
  'Monthly stipend of EUR 1,200, travel allowance, health insurance, German language course subsidy',
  'Bachelor or Master degree with above-average grades, detailed research proposal, language proficiency',
  'https://www.daad.de',
  'https://images.pexels.com/photos/2982449/pexels-photo-2982449.jpeg',
  true, 'active', 1567
),
(
  'Fulbright Foreign Student Program 2025-2026',
  'fulbright-foreign-student-program-2025',
  'The Fulbright Foreign Student Program brings over 4,000 international students to the United States each year to pursue Master''s or Ph.D. degrees at leading American universities.',
  'United States',
  'Various US Universities',
  'fully_funded',
  'masters',
  '2025-09-30',
  'Full tuition, monthly living allowance, health insurance, round-trip airfare, settling-in allowance',
  'Strong academic record, English language proficiency (TOEFL/IELTS), leadership potential, clear academic goals',
  'https://foreign.fulbrightonline.org',
  'https://images.pexels.com/photos/1462630/pexels-photo-1462630.jpeg',
  true, 'active', 2341
),
(
  'Chevening Scholarships - UK Government 2025',
  'chevening-scholarships-uk-2025',
  'Chevening is the UK government''s international awards programme, offering fully funded scholarships to outstanding emerging leaders to study a one-year master''s degree in the UK.',
  'United Kingdom',
  'Any UK University',
  'fully_funded',
  'masters',
  '2025-11-05',
  'Full tuition fees, monthly living stipend, travel costs to/from UK, arrival and departure allowance, visa fees',
  'Two years of work experience, undergraduate degree equivalent to UK 2:1, English language requirement, not a UK/dual citizen',
  'https://www.chevening.org',
  'https://images.pexels.com/photos/672532/pexels-photo-672532.jpeg',
  true, 'active', 3102
),
(
  'Commonwealth Scholarship and Fellowship Plan',
  'commonwealth-scholarship-fellowship-2025',
  'Commonwealth Scholarships enable talented and motivated individuals from Commonwealth countries to gain the knowledge and skills required for sustainable development.',
  'United Kingdom',
  'Various UK Universities',
  'fully_funded',
  'phd',
  '2025-12-15',
  'Approved tuition fees, monthly stipend, airfare, thesis grant, introductory allowance',
  'Commonwealth citizenship, first class undergraduate degree, research proposal, two academic references',
  'https://cscuk.fcdo.gov.uk',
  'https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg',
  false, 'active', 987
),
(
  'Gates Cambridge Scholarship 2025',
  'gates-cambridge-scholarship-2025',
  'Gates Cambridge Scholarships are awarded to outstanding applicants from outside the UK to pursue a full-time postgraduate degree at the University of Cambridge.',
  'United Kingdom',
  'University of Cambridge',
  'fully_funded',
  'phd',
  '2025-12-04',
  'University Composition Fee, maintenance allowance, one return airfare, additional allowances',
  'Apply to Cambridge postgraduate course, outstanding academic record, leadership potential, commitment to improving lives of others',
  'https://www.gatescambridge.org',
  'https://images.pexels.com/photos/1427541/pexels-photo-1427541.jpeg',
  true, 'active', 4521
),
(
  'Erasmus Mundus Joint Master Degrees 2025',
  'erasmus-mundus-joint-masters-2025',
  'Erasmus Mundus scholarships fund highly integrated study programmes at master level that bring together higher education institutions from Europe and beyond.',
  'Europe (Multiple Countries)',
  'Multiple European Universities',
  'fully_funded',
  'masters',
  '2025-02-28',
  'Monthly allowance of EUR 1,400, travel allowance, installation costs, tuition fees waiver',
  'Bachelor degree, English proficiency, motivation letter, two academic references',
  'https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus',
  'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg',
  true, 'active', 2789
)
ON CONFLICT (slug) DO NOTHING;

-- SEED INTERNSHIPS
INSERT INTO internships (title, slug, description, organization, country, city, duration, stipend, deadline, official_link, featured_image, featured, status, views)
VALUES
(
  'NASA Summer Internship Program 2025',
  'nasa-summer-internship-2025',
  'Work alongside NASA scientists and engineers on real space exploration missions. The program offers undergraduate and graduate students hands-on STEM research experience across NASA centers.',
  'NASA',
  'United States',
  'Various NASA Centers',
  '10 weeks (Summer)',
  '$7,000 - $12,000',
  '2025-03-15',
  'https://intern.nasa.gov',
  'https://images.pexels.com/photos/2159/flight-sky-earth-space.jpg',
  true, 'active', 2456
),
(
  'CERN Summer Student Programme 2025',
  'cern-summer-student-2025',
  'The CERN Summer Student Programme offers undergraduate students the chance to participate in the day-to-day work of research teams at the world''s largest particle physics laboratory in Geneva.',
  'CERN',
  'Switzerland',
  'Geneva',
  '8-13 weeks',
  'CHF 95/day + accommodation',
  '2025-01-31',
  'https://careers.cern.ch/students',
  'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg',
  true, 'active', 1789
),
(
  'WHO Research Internship Programme',
  'who-research-internship-2025',
  'The World Health Organization offers a structured learning opportunity for students interested in global public health, health policy, and biomedical research.',
  'WHO',
  'Switzerland',
  'Geneva',
  '3-6 months',
  'Unpaid (some stipends available)',
  '2025-03-31',
  'https://www.who.int/careers/internships',
  'https://images.pexels.com/photos/3786157/pexels-photo-3786157.jpeg',
  false, 'active', 876
)
ON CONFLICT (slug) DO NOTHING;
