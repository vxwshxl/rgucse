// Introduction to Data Science (B.Tech 5th semester): all 50 "important practice questions", tagged with their
// number. Q1–15 are 2-mark questions (definition + 2–3 points, a small table where it is a "differentiate").
// Q16–50 are 5-mark questions (definition, headed points, a table or worked steps, a closing line).
// visual adds an interactive chart, diagram or worked-example animation (see components/viz/ds.tsx).
import type { Answer, Question, SubjectContent, Topic } from "../types";

const topics: Topic[] = [
  { id: "intro", title: "Data Science & Project Lifecycle", hue: "green", blurb: "Phases of a project, tools: Python, SQL, spreadsheets, BI" },
  { id: "data", title: "Types of Data", hue: "blue", blurb: "Structured, semi-structured (JSON/XML), unstructured" },
  { id: "prep", title: "Scaling & Encoding", hue: "purple", blurb: "Why scale, Min–Max, z-score, label and one-hot encoding" },
  { id: "clean", title: "Missing Values, Outliers & Preprocessing", hue: "orange", blurb: "Imputation, IQR method, preprocessing order" },
  { id: "stats", title: "Correlation & Statistical Tests", hue: "pink", blurb: "Covariance vs correlation, causation, t-test, ANOVA, χ²" },
  { id: "eda", title: "Exploratory Data Analysis", hue: "teal", blurb: "Histogram, box plot, scatter, pair plot, heatmap; EDA steps" },
  { id: "ml", title: "Supervised & Unsupervised Learning", hue: "blue", blurb: "Labels vs no labels, regression vs classification" },
  { id: "models", title: "Linear, Logistic Regression & Decision Trees", hue: "purple", blurb: "Best-fit line, sigmoid, splitting rules" },
  { id: "eval", title: "Model Evaluation", hue: "red", blurb: "Confusion matrix, precision, recall, F1, RMSE, imbalance" },
  { id: "apps", title: "Applications & Communication", hue: "yellow", blurb: "Domains, decisions, dashboards, a full case study" },
];

const S = (bank: number, topic: string, q: string, a: Answer): Question => ({ id: `qb${bank}`, topic, marks: 2, q, a, bank });
const L = (bank: number, topic: string, q: string, a: Answer): Question => ({ id: `qb${bank}`, topic, marks: 5, q, a, bank });

const DS_DEF = "Data science is an **interdisciplinary field that uses statistics, programming and domain knowledge to collect, clean, analyse and model data** in order to extract useful insights and support decisions.";
const STRUCT_DEF = "**Structured data** is organised in a **fixed schema of rows and columns** (tables), so every record has the same fields and it can be stored and queried directly with SQL.";
const MISSING_DEF = "**Missing values** are entries in a dataset where **no value is recorded** (blank, NULL, NaN), caused by skipped survey questions, sensor failures, data-entry errors or merging of sources.";
const SCALE_DEF = "**Feature scaling** transforms numerical attributes so that they lie on a **comparable range or distribution**, so that no attribute dominates a model just because it is measured in larger units.";
const COV_DEF = "**Covariance** measures the **direction** in which two variables change together; **correlation** (Pearson's r) is covariance **divided by the product of their standard deviations**, giving a unit-free value between **−1 and +1** that shows both direction and strength.";
const SUP_DEF = "**Supervised learning** learns a mapping from inputs to outputs using **labelled examples** (each record has the correct answer). **Unsupervised learning** finds **hidden structure, such as groups, in unlabelled data**.";
const CM_DEF = "A **confusion matrix** is a table that compares a classifier's **predicted classes with the actual classes**, giving True Positives (TP), False Positives (FP), False Negatives (FN) and True Negatives (TN).";
const OUT_DEF = "An **outlier** is an observation that lies **unusually far from the rest of the data**, caused by a measurement or entry error, or by a genuine but rare event.";

const questions: Question[] = [
  /* ================================================================ DATA SCIENCE & LIFECYCLE */
  S(5, "intro", "Mention four software tools or platforms that support activities in a data science project.", {
    def: "Data-science tools are the **software used to collect, store, clean, analyse, model and present data** during a project.",
    visual: "tools",
    list: [
      "**Python** (pandas, NumPy, scikit-learn, Matplotlib) for cleaning, analysis and machine learning.",
      "**SQL** (MySQL, PostgreSQL) to store and query data in databases.",
      "**Spreadsheet software** (MS Excel, Google Sheets) for quick calculations and small datasets.",
      "**BI platforms** (Power BI, Tableau) for dashboards and reports. Others: R, Jupyter Notebook.",
    ],
  }),
  S(6, "intro", "State the major phases involved in carrying out a data science project, from defining the problem to presenting findings.", {
    def: "A data science project follows a **lifecycle of phases** that turns a business question into a data-driven answer.",
    visual: "lifecycle",
    list: [
      "**1. Problem definition** → **2. Data collection** → **3. Data cleaning & preparation** → **4. Exploratory data analysis (EDA)**.",
      "**5. Modelling** → **6. Evaluation** → **7. Communication / deployment** of findings.",
      "The cycle is **iterative**: results often send the team back to an earlier phase.",
    ],
  }),
  L(16, "intro", "Describe a complete data science project cycle. Explain how problem definition, data acquisition, preparation, analysis, modelling and communication contribute to the final outcome.", {
    def: "The **data science project cycle (lifecycle)** is the **ordered, iterative sequence of phases**, from understanding a business problem to communicating results, through which raw data is turned into **actionable decisions**.",
    intro: DS_DEF,
    visual: "lifecycle",
    points: [
      ["Problem definition", "Understand the business goal and turn it into a clear, measurable question (e.g. *Which customers are likely to leave next month?*). It fixes the target variable, the success metric and the scope, so all later work is aimed at the right goal."],
      ["Data acquisition", "Collect the data needed from databases (SQL), files (CSV, Excel), APIs, web scraping, sensors or surveys. The quality and relevance of this data set an upper limit on how good the result can be."],
      ["Data preparation (cleaning)", "Handle missing values, remove duplicates, fix wrong types and inconsistent entries, treat outliers, encode categories and scale numbers. This usually takes **60–80 % of project time**."],
      ["Exploratory data analysis", "Summarise and visualise the data (statistics, histograms, box plots, scatter plots, correlation heatmaps) to find patterns, relationships and problems, and to choose features."],
      ["Modelling", "Choose and train suitable models: regression for numbers, classification for categories, clustering for groups. The data is split into training and testing sets."],
      ["Evaluation", "Measure performance on unseen data with suitable metrics (accuracy, precision, recall, F1, RMSE) and compare models; if the result is poor, return to earlier phases."],
      ["Communication & deployment", "Present findings to stakeholders through reports, dashboards and clear visuals, and deploy the model into real use, then monitor it."],
    ],
    table: {
      head: ["Phase", "Key question", "Output"],
      rows: [
        ["Problem definition", "What are we trying to decide?", "Clear objective & metric"],
        ["Acquisition", "What data do we need?", "Raw dataset"],
        ["Preparation", "Is the data usable?", "Clean, analysis-ready data"],
        ["Analysis (EDA)", "What does the data show?", "Patterns, insights, features"],
        ["Modelling", "Can we predict / group?", "Trained model"],
        ["Communication", "What should we do?", "Report, dashboard, decision"],
      ],
    },
    end: "Each phase feeds the next, and the cycle repeats: a well-defined problem and clean data matter as much as the model itself.",
  }),
  L(18, "intro", "Explain how Python, SQL, spreadsheet software and business-intelligence platforms can be used at different stages of a data science project.", {
    def: "Different tools suit **different stages of the data science lifecycle**: SQL to **retrieve** data, spreadsheets to **inspect** it quickly, Python to **clean, analyse and model** it, and BI platforms to **present** it.",
    visual: "tools",
    points: [
      ["SQL: data acquisition & storage", "Structured Query Language retrieves, filters, joins and aggregates data stored in relational databases (MySQL, PostgreSQL, Oracle). E.g. SELECT the last year's sales joined with customer details. Used mainly in the **collection** stage."],
      ["Spreadsheets: quick exploration", "MS Excel / Google Sheets are used for small datasets: viewing raw data, sorting, filtering, simple formulas (AVERAGE, COUNTIF), pivot tables and basic charts. Good for a **first look** and for non-programmers."],
      ["Python: preparation, analysis, modelling", "**pandas** for cleaning and transformation, **NumPy** for numerical computing, **Matplotlib / Seaborn** for EDA plots, **scikit-learn** for machine-learning models and evaluation. Used in the **core** stages, usually in Jupyter Notebook."],
      ["BI platforms: communication", "**Power BI, Tableau, Looker** connect to data sources and build interactive dashboards and reports with drag-and-drop, so managers can explore KPIs. Used in the **communication** stage."],
      ["Working together", "A typical flow: SQL extracts data → Python cleans and models it → results are exported → BI dashboard shares them; spreadsheets are used for checks along the way."],
    ],
    table: {
      head: ["Tool", "Main stage", "Typical tasks"],
      rows: [
        ["SQL", "Acquisition / storage", "Query, join, filter, aggregate"],
        ["Spreadsheet", "Early exploration", "Sort, filter, pivot table, simple chart"],
        ["Python", "Preparation, EDA, modelling", "pandas, NumPy, Seaborn, scikit-learn"],
        ["BI platform", "Communication", "Dashboards, KPI reports, sharing"],
      ],
    },
    end: "No single tool covers everything well; choosing the right tool for each stage makes the project faster and easier to share.",
  }),

  /* ================================================================ TYPES OF DATA */
  S(1, "data", "What distinguishes a well-organised tabular dataset from data stored in a loosely formatted document? Give one example.", {
    def: STRUCT_DEF,
    visual: "data-types",
    list: [
      "A **tabular (structured)** dataset has a **fixed schema**: same columns for every row, defined data types, easy to sort and query. *Example: a student table (Roll no, Name, Marks) in MySQL or Excel.*",
      "A **loosely formatted** document has **no fixed schema**; fields vary and must be parsed before analysis. *Example: a Word file of feedback, or JSON records with different fields.*",
    ],
  }),
  S(7, "data", "How does semi-structured information differ from data that has no predefined organisational format? Give one example.", {
    def: "**Semi-structured data** has **no fixed table schema but carries tags or keys** that organise it (self-describing). **Unstructured data** has **no predefined format at all**.",
    visual: "data-types",
    table: {
      head: ["Semi-structured", "Unstructured"],
      rows: [
        ["Organised by tags / key–value pairs", "No organisation or schema"],
        ["Can be parsed directly into fields", "Needs NLP / image processing to extract meaning"],
        ["**Example:** JSON, XML, e-mail headers", "**Example:** images, videos, audio, free text"],
      ],
    },
  }),
  L(17, "data", "Compare tabular records, loosely structured records such as JSON or XML, and free-form content such as images or text. Give a suitable example of each.", {
    def: "Based on organisation, data is classified as **structured** (tabular, fixed schema), **semi-structured** (self-describing tags or keys, flexible schema) and **unstructured** (no predefined format).",
    visual: "data-types",
    points: [
      ["Structured (tabular) data", "Stored in **rows and columns** with a **fixed schema**; every record has the same fields with defined types. Easily stored in relational databases and queried with **SQL**. About 10–20 % of all data. *Example: a bank's customer table (Account no, Name, Balance).*"],
      ["Semi-structured data", "Has **no rigid table schema** but uses **tags, keys or markers** (JSON, XML, HTML, YAML) to separate fields; records may have different or nested fields. Stored in NoSQL databases (MongoDB). *Example: {\"name\": \"Asha\", \"skills\": [\"Python\", \"SQL\"]} from a web API.*"],
      ["Unstructured data", "Has **no predefined model or organisation**: images, audio, video, social-media posts, e-mails, PDFs. It is **80–90 % of all data** and needs NLP, computer vision or deep learning to extract features. *Example: product photos, customer reviews.*"],
      ["Ease of analysis", "Structured is the easiest to analyse; semi-structured needs parsing (flattening) first; unstructured needs feature extraction, so it is the hardest."],
    ],
    table: {
      head: ["Basis", "Structured", "Semi-structured", "Unstructured"],
      rows: [
        ["Schema", "Fixed, predefined", "Flexible, self-describing", "None"],
        ["Format", "Tables (rows & columns)", "JSON, XML, HTML", "Text, images, audio, video"],
        ["Storage", "RDBMS (MySQL, Oracle)", "NoSQL (MongoDB), files", "Data lakes, file systems"],
        ["Querying", "SQL", "XPath, JSON queries", "NLP, computer vision"],
        ["Example", "Student marks table", "API response in JSON", "Tweets, CCTV footage"],
      ],
    },
    end: "As we move from structured to unstructured data, flexibility increases but so does the effort needed to analyse it.",
  }),

  /* ================================================================ SCALING & ENCODING */
  S(2, "prep", "Why is it necessary to bring numerical attributes to a comparable scale before certain machine-learning tasks?", {
    def: SCALE_DEF,
    visual: "scale-why",
    list: [
      "**Distance-based** algorithms (KNN, K-means, SVM) would be dominated by the attribute with the **largest range**, e.g. income (₹20,000–1,00,000) swamps age (20–60).",
      "**Gradient-descent** models converge faster, and coefficients become comparable. Methods: **Min–Max** scaling and **z-score** standardisation.",
    ],
  }),
  S(12, "prep", "What is the purpose of converting text-based categories into numerical representations before model training?", {
    def: "**Encoding** converts **categorical (text) values into numbers**, because most machine-learning algorithms perform mathematical operations and **accept only numerical input**.",
    visual: "encoding",
    list: [
      "**Label encoding** gives each category an integer (suits ordinal data: Low = 0, Medium = 1, High = 2).",
      "**One-hot encoding** makes one 0/1 column per category (suits nominal data like City), so no false order is implied.",
    ],
  }),
  L(19, "prep", "A dataset contains the values 10, 20, 30 and 40. Transform these observations to the interval [0, 1] using Min–Max scaling. Show all calculations.", {
    def: "**Min–Max scaling (normalisation)** linearly rescales a feature to the range **[0, 1]** using **x′ = (x − x_min) / (x_max − x_min)**; the minimum becomes 0, the maximum becomes 1.",
    visual: "minmax",
    points: [
      ["Step 1: find min and max", "x_min = **10**, x_max = **40**."],
      ["Step 2: range", "x_max − x_min = 40 − 10 = **30**."],
      ["x = 10", "x′ = (10 − 10) / 30 = 0 / 30 = **0**"],
      ["x = 20", "x′ = (20 − 10) / 30 = 10 / 30 = **0.333**"],
      ["x = 30", "x′ = (30 − 10) / 30 = 20 / 30 = **0.667**"],
      ["x = 40", "x′ = (40 − 10) / 30 = 30 / 30 = **1**"],
    ],
    table: {
      head: ["x", "x − 10", "÷ 30", "Scaled x′"],
      rows: [
        ["10", "0", "0/30", "**0.000**"],
        ["20", "10", "10/30", "**0.333**"],
        ["30", "20", "20/30", "**0.667**"],
        ["40", "30", "30/30", "**1.000**"],
      ],
    },
    end: "Scaled values = **{0, 0.333, 0.667, 1}**: the equal gaps of 10 become equal gaps of 1/3, so the shape of the data is kept and only the scale changes.",
  }),
  L(20, "prep", "For the observations 10, 20 and 30, calculate the standardized values using a mean of 20 and a standard deviation of 10. Interpret the results briefly.", {
    def: "**Standardisation (z-score scaling)** rescales a value by how many **standard deviations it lies from the mean**: **z = (x − μ) / σ**. The result has **mean 0 and standard deviation 1**.",
    visual: "zscore",
    points: [
      ["Given", "μ = **20**, σ = **10**."],
      ["x = 10", "z = (10 − 20) / 10 = −10 / 10 = **−1**"],
      ["x = 20", "z = (20 − 20) / 10 = 0 / 10 = **0**"],
      ["x = 30", "z = (30 − 20) / 10 = 10 / 10 = **+1**"],
      ["Interpretation", "**10** is one standard deviation **below** the mean; **20** is **exactly at** the mean; **30** is one standard deviation **above** the mean. The standardised values are centred at 0."],
      ["Use", "Z-scores make features with different units comparable and help spot outliers (|z| > 3 is usually unusual). Preferred for algorithms that assume centred data (PCA, logistic regression, SVM)."],
    ],
    table: {
      head: ["x", "x − μ", "(x − μ) / σ", "z"],
      rows: [
        ["10", "−10", "−10/10", "**−1**"],
        ["20", "0", "0/10", "**0**"],
        ["30", "+10", "10/10", "**+1**"],
      ],
    },
    end: "Standardised values = **{−1, 0, +1}**: symmetric around the mean, telling how far and in which direction each value lies from the average.",
  }),
  L(22, "prep", "A dataset contains a categorical attribute City with values {Guwahati, Silchar, Guwahati, Jorhat}. Apply a suitable encoding approach and show the resulting numerical representation.", {
    def: "**Categorical encoding** converts text categories into numbers. **One-hot encoding** creates **one binary (0/1) column for every distinct category**; a row has 1 in the column of its own category and 0 elsewhere.",
    visual: "encoding",
    points: [
      ["Step 1: find the categories", "Distinct values of City = **{Guwahati, Jorhat, Silchar}** → 3 categories."],
      ["Step 2: choose the method", "City is **nominal** (no natural order). Label encoding (Guwahati = 0, Jorhat = 1, Silchar = 2) would wrongly suggest Silchar > Jorhat > Guwahati, so **one-hot encoding** is suitable."],
      ["Step 3: create columns", "Make three columns: City_Guwahati, City_Jorhat, City_Silchar."],
      ["Step 4: fill 0/1", "Put 1 in the column matching each row's city, 0 in the others (see table)."],
      ["Label encoding (for comparison)", "Guwahati → 0, Jorhat → 1, Silchar → 2, so the column becomes **[0, 2, 0, 1]**; acceptable for tree-based models but not for distance or linear models."],
    ],
    table: {
      head: ["Row", "City", "City_Guwahati", "City_Jorhat", "City_Silchar"],
      rows: [
        ["1", "Guwahati", "**1**", "0", "0"],
        ["2", "Silchar", "0", "0", "**1**"],
        ["3", "Guwahati", "**1**", "0", "0"],
        ["4", "Jorhat", "0", "**1**", "0"],
      ],
    },
    end: "One-hot encoding gives vectors Guwahati = [1, 0, 0], Jorhat = [0, 1, 0], Silchar = [0, 0, 1]: every city is equally distant from the others, with no false order.",
  }),

  /* ================================================================ MISSING VALUES, OUTLIERS, PREPROCESSING */
  S(8, "clean", "Why should incomplete entries be examined and treated before training a predictive model?", {
    def: MISSING_DEF,
    visual: "missing",
    list: [
      "Most algorithms (linear regression, SVM, KNN in scikit-learn) **cannot handle NaN** and fail or drop rows silently.",
      "Ignoring them **biases results** and reduces accuracy; examining *why* data is missing guides the right fix (delete, impute with mean/median/mode, or predict).",
    ],
  }),
  L(21, "clean", "Prepare a suitable data-preparation plan for a dataset containing blank numerical entries, categorical fields and numerical attributes measured in different units.", {
    def: "**Data preparation** is the process of **cleaning and transforming raw data into a consistent, complete, numeric form** that a machine-learning model can use.",
    visual: "pipeline",
    points: [
      ["1. Inspect the data", "Use df.info(), df.describe() and df.isnull().sum() to find data types, blank entries per column and value ranges."],
      ["2. Handle blank numerical entries", "If very few rows are blank, delete them; otherwise **impute**: **mean** for roughly symmetric data, **median** if skewed or outliers exist. Optionally add a 'was missing' indicator column."],
      ["3. Handle categorical fields", "Fill missing categories with the **mode** or an 'Unknown' label; fix spellings (\"guwahati\" vs \"Guwahati\")."],
      ["4. Encode categorical fields", "**One-hot encoding** for nominal fields (City, Gender); **label/ordinal encoding** for ordered ones (Low < Medium < High)."],
      ["5. Scale numerical attributes", "Features in different units (age in years, income in ₹, height in cm) are brought to a common scale: **Min–Max** to [0, 1] or **z-score** standardisation."],
      ["6. Split & avoid leakage", "Split into training and test sets **before** fitting imputers and scalers; fit them on training data only, then apply the same transformation to test data."],
    ],
    table: {
      head: ["Problem", "Technique", "Example"],
      rows: [
        ["Blank numbers", "Mean / median imputation", "Missing age → median age 21.5"],
        ["Categorical text", "One-hot / label encoding", "City → 3 binary columns"],
        ["Different units", "Min–Max / z-score", "Income ₹ and age yrs → [0, 1]"],
      ],
    },
    end: "Following this order (inspect → impute → encode → scale) produces clean, comparable features and avoids information leaking from the test set.",
  }),
  L(23, "clean", "Explain any four approaches for dealing with missing observations. Mention one situation in which each approach may be suitable.", {
    def: MISSING_DEF,
    intro: "The right approach depends on **how much** is missing and **why**. Four common approaches:",
    visual: "missing",
    points: [
      ["1. Deletion (listwise / column drop)", "Remove the rows (or the whole column) that contain missing values. **Suitable when:** only a few rows (< 5 %) are missing at random in a large dataset, or a column is mostly empty (e.g. 80 % blank)."],
      ["2. Mean / median imputation", "Replace a missing number with the column's **mean** (symmetric data) or **median** (skewed data or outliers present). **Suitable when:** a numerical column like *Age* or *Salary* has a moderate number of blanks."],
      ["3. Mode imputation / 'Unknown' category", "Replace a missing category with the **most frequent value**, or a new label 'Unknown'. **Suitable when:** a categorical field like *City* or *Gender* has a few blanks."],
      ["4. Forward / backward fill", "Copy the previous (or next) valid observation. **Suitable when:** data is ordered in time, e.g. a temperature sensor reading missing for one minute."],
      ["5. Predictive imputation (KNN / regression)", "Estimate the missing value from similar records or other columns. **Suitable when:** the attribute is strongly related to others, e.g. predict missing *weight* from *height* and *age*."],
    ],
    table: {
      head: ["Approach", "Best for", "Drawback"],
      rows: [
        ["Deletion", "Few rows missing, large data", "Loses data, may bias"],
        ["Mean / median", "Numerical columns", "Reduces variance"],
        ["Mode", "Categorical columns", "Over-represents the commonest class"],
        ["Forward fill", "Time series", "Wrong if values change quickly"],
        ["KNN / regression", "Related attributes", "More computation"],
      ],
    },
    end: "No single method is always best: study the missingness pattern first, and prefer simple imputation for small gaps and model-based imputation when columns are related.",
  }),
  L(24, "clean", "A dataset contains the sorted values 10, 12, 13, 14, 15, 16, 18 and 40. Use the interquartile-range approach to examine whether an observation is unusually distant from the rest. Show the main steps.", {
    def: "The **interquartile range (IQR)** is **Q3 − Q1**, the spread of the middle 50 % of data. By the **IQR (Tukey) rule**, a value is an **outlier** if it lies **below Q1 − 1.5 × IQR or above Q3 + 1.5 × IQR**.",
    visual: "iqr",
    points: [
      ["Step 1: data (n = 8, sorted)", "10, 12, 13, 14 | 15, 16, 18, 40"],
      ["Step 2: median (Q2)", "Middle two values are 14 and 15 → Q2 = (14 + 15) / 2 = **14.5**."],
      ["Step 3: Q1 (median of lower half)", "Lower half 10, 12, 13, 14 → Q1 = (12 + 13) / 2 = **12.5**."],
      ["Step 4: Q3 (median of upper half)", "Upper half 15, 16, 18, 40 → Q3 = (16 + 18) / 2 = **17**."],
      ["Step 5: IQR", "IQR = Q3 − Q1 = 17 − 12.5 = **4.5**; 1.5 × IQR = **6.75**."],
      ["Step 6: fences", "Lower fence = 12.5 − 6.75 = **5.75**; upper fence = 17 + 6.75 = **23.75**."],
      ["Step 7: decision", "All values from 10 to 18 lie inside [5.75, 23.75]. **40 > 23.75**, so **40 is an outlier**."],
    ],
    end: "The value **40** is unusually distant from the rest and should be investigated (an entry error or a genuine extreme) before modelling.",
  }),
  L(25, "clean", "Explain how an extreme numerical observation can affect data analysis and model performance. Describe suitable ways to investigate and handle such observations.", {
    def: OUT_DEF,
    visual: "outlier-effect",
    intro: "**Effects of an outlier:**",
    points: [
      ["Distorts summary statistics", "The **mean and standard deviation** are pulled towards the outlier. For 10, 12, 13, 14, 15, 16, 18 the mean is 14; adding 40 raises it to **17.25**, while the median only moves from 14 to 14.5."],
      ["Misleads models", "Linear regression minimises squared errors, so one extreme point can **tilt the best-fit line**; distance-based models (KNN, K-means) are also pulled; the model then fits normal data poorly."],
      ["Breaks scaling & tests", "In Min–Max scaling the outlier squeezes all other values near 0; t-tests and correlations can become misleading."],
      ["Investigate: visual", "**Box plot** (points beyond the whiskers), histogram and scatter plot show values far from the rest."],
      ["Investigate: statistical", "**IQR rule** (outside Q1 − 1.5·IQR, Q3 + 1.5·IQR) or **z-score** (|z| > 3). Then check the source: is it an error (age = 250) or genuine (a very rich customer)?"],
      ["Handle", "**Remove** if it is an error; **cap (winsorise)** it at the fence value; **transform** (log / square root) to reduce skew; **impute** a corrected value; or use **robust methods** (median, tree models, RobustScaler) that are less sensitive."],
    ],
    end: "Outliers should never be deleted blindly: investigate the cause first, because a genuine extreme may be the most important observation (e.g. fraud).",
  }),
  L(44, "clean", "A dataset includes missing values, one categorical field, numerical variables with different ranges and a possible extreme value. Arrange the preprocessing operations in a logical sequence and justify your choices.", {
    def: "**Data preprocessing** is the set of operations that convert raw data into a **clean, consistent and numeric** form; the **order matters** because each step changes the data used by the next.",
    visual: "pipeline",
    points: [
      ["1. Explore & inspect", "Check types, missing counts and ranges first (info(), describe(), box plots), so every later decision is based on evidence."],
      ["2. Detect & treat the extreme value", "Use the IQR rule / z-score; correct, cap or remove it. **Done before imputation and scaling** because an outlier would distort the mean used for imputing and the min/max used for scaling."],
      ["3. Handle missing values", "Impute numbers with median/mean and the categorical field with the mode. **Done before encoding** so no blank category creates a meaningless extra column."],
      ["4. Encode the categorical field", "One-hot (nominal) or label (ordinal) encoding turns text into numbers the model can use."],
      ["5. Split train / test", "Split before fitting the scaler so test-set information does not leak into training."],
      ["6. Scale numerical variables", "Min–Max or standardisation **last**, on clean numbers, fitted on training data only. One-hot columns (already 0/1) need no scaling."],
    ],
    flow: ["Inspect", "Outliers", "Missing values", "Encode", "Split", "Scale", "Model"],
    end: "Sequence: **inspect → outliers → impute → encode → split → scale**. Each step prepares correct input for the next, giving a reliable model.",
  }),
  L(45, "clean", "Explain the difference between data cleaning, data transformation and feature preparation. Give one example of each operation.", {
    def: "**Data cleaning** fixes **errors and gaps** in the data; **data transformation** changes the **form or scale** of values; **feature preparation (engineering)** creates and selects the **inputs given to the model**.",
    visual: "prep-kinds",
    points: [
      ["Data cleaning", "Detects and corrects **inaccurate, incomplete, duplicate or inconsistent** records: imputing missing values, removing duplicates, correcting typos and wrong types, treating outliers. *Example: replacing a blank Age with the median age, or merging \"Ghy\" and \"Guwahati\".*"],
      ["Data transformation", "Converts data into a **suitable format or scale** without changing its meaning: normalisation, standardisation, log transform, encoding, date parsing, aggregation. *Example: Min–Max scaling of salary to [0, 1], or one-hot encoding City.*"],
      ["Feature preparation", "Creates **new informative features** and selects the useful ones: deriving, combining, binning and dropping features. *Example: Age from Date of Birth, BMI = weight / height², dropping one of two highly correlated features.*"],
      ["Order", "Cleaning comes first, then transformation, then feature preparation, though in practice they overlap and repeat."],
    ],
    table: {
      head: ["Basis", "Cleaning", "Transformation", "Feature preparation"],
      rows: [
        ["Goal", "Correct & complete", "Suitable format / scale", "Better model inputs"],
        ["Changes", "Wrong / missing values", "Representation of values", "Set of features"],
        ["Example", "Fill missing Age", "Scale Salary to [0, 1]", "BMI from weight, height"],
      ],
    },
    end: "Cleaning makes data **correct**, transformation makes it **usable**, and feature preparation makes it **informative**.",
  }),

  /* ================================================================ CORRELATION & STATISTICAL TESTS */
  S(3, "stats", "How can correlation information help reveal relationships among variables during initial data analysis?", {
    def: "**Correlation** (Pearson's r, from −1 to +1) measures the **strength and direction of the linear relationship** between two variables.",
    visual: "correlation",
    list: [
      "Shows which variables **move together** (r near +1), move **oppositely** (near −1) or are **unrelated** (near 0); a **heatmap** shows all pairs at once.",
      "Helps pick features strongly related to the target and spot **redundant** (highly inter-correlated) inputs.",
    ],
  }),
  S(9, "stats", "Distinguish covariance from correlation in terms of interpretation and scale.", {
    def: COV_DEF,
    visual: "cov-corr",
    table: {
      head: ["Covariance", "Correlation"],
      rows: [
        ["Shows **direction** only", "Shows **direction and strength**"],
        ["**Unbounded** (−∞ to +∞)", "**Bounded**: −1 to +1"],
        ["Depends on **units** (changes if cm → m)", "**Unit-free**; unchanged by scale"],
        ["Cov(X,Y) = Σ(x−x̄)(y−ȳ)/(n−1)", "r = Cov(X,Y) / (σx·σy)"],
      ],
    },
  }),
  S(13, "stats", "State one key difference between a statistical relationship and a causal relationship.", {
    def: "A **statistical relationship (correlation)** means two variables **change together**; a **causal relationship** means a change in one variable **directly produces** a change in the other.",
    visual: "causation",
    list: [
      "**Correlation does not imply causation**: ice-cream sales and drowning cases rise together, but both are caused by a third factor, **hot weather** (a confounder).",
      "Causation must be shown by **controlled experiments** (randomised trials, A/B tests), not by correlation alone.",
    ],
  }),
  L(26, "stats", "A dataset has three attributes with correlations r(P,Q)=0.92, r(P,R)=0.08 and r(Q,R)=0.10. Identify the most strongly associated pair and discuss how this information may guide feature selection.", {
    def: "The **correlation coefficient r** measures the strength of a linear relationship: |r| ≥ 0.7 is **strong**, 0.3–0.7 **moderate**, and below 0.3 **weak / negligible**.",
    visual: "heatmap",
    points: [
      ["Most strongly associated pair", "**P and Q (r = 0.92)**: a very strong positive linear relationship; when P increases, Q almost always increases."],
      ["Weak pairs", "P–R (0.08) and Q–R (0.10) are close to 0, so **R is nearly independent** of P and Q: it carries different information."],
      ["Redundancy (multicollinearity)", "Since P and Q almost duplicate each other, keeping both adds little new information and causes **multicollinearity** in linear models: unstable coefficients that are hard to interpret."],
      ["Feature-selection decision", "**Keep only one of P and Q**: the one more correlated with the target, easier to measure or more meaningful; or combine them into one feature (average / PCA)."],
      ["Keep R", "R is not redundant; keep it if it is related to the **target variable** (check its correlation with the target, not just with P and Q)."],
      ["Benefit", "Fewer, non-redundant features give a simpler, faster model that overfits less and is easier to explain."],
    ],
    table: {
      head: ["Pair", "r", "Strength", "Action"],
      rows: [
        ["P–Q", "0.92", "Very strong", "Redundant: keep one"],
        ["P–R", "0.08", "Negligible", "Independent information"],
        ["Q–R", "0.10", "Negligible", "Independent information"],
      ],
    },
    end: "Suggested feature set: **{P (or Q), R}**. Correlation among inputs guides removal of redundancy, while correlation with the target guides relevance.",
  }),
  L(27, "stats", "Differentiate covariance and correlation. Explain why correlation is generally easier to compare across pairs of variables.", {
    def: COV_DEF,
    visual: "cov-corr",
    table: {
      head: ["Basis", "Covariance", "Correlation"],
      rows: [
        ["Meaning", "Direction of joint variation", "Direction **and strength** of linear relation"],
        ["Formula", "Cov(X,Y) = Σ(xᵢ − x̄)(yᵢ − ȳ) / (n − 1)", "r = Cov(X,Y) / (σx × σy)"],
        ["Range", "−∞ to +∞ (unbounded)", "−1 to +1 (bounded)"],
        ["Units", "Product of the two units (cm·kg)", "Unit-free (dimensionless)"],
        ["Effect of scale", "Changes if units change", "Unchanged by change of units or scale"],
        ["Interpretation", "Only the sign is meaningful", "Sign + magnitude (0.9 = strong)"],
        ["Use", "Input to PCA, portfolio variance", "Feature selection, EDA heatmaps"],
      ],
    },
    points: [
      ["Why correlation is easier to compare (1): standardised", "Correlation divides covariance by both standard deviations, so it is **standardised**: every pair is measured on the same −1 to +1 scale."],
      ["(2) Independent of units", "Height measured in cm or in metres gives the **same r** with weight, but very different covariances (e.g. 113.3 vs 1.133 when cm → m). So covariances of different pairs cannot be compared, but correlations can."],
      ["(3) Direct interpretation", "r = 0.92 is clearly stronger than r = 0.30 for any pair, and r² gives the share of variation explained, so correlation heatmaps rank all relationships at a glance."],
    ],
    end: "Both have the same sign, but correlation is covariance made unit-free, which is why it is used to compare relationships across variables.",
  }),
  L(28, "stats", "Select and justify an appropriate statistical test for each case: (i) comparing the average scores of two independent groups, (ii) comparing average scores across three groups, and (iii) checking association between two categorical attributes.", {
    def: "A **statistical (hypothesis) test** checks whether an observed difference or association is **real or due to chance**, by comparing a **null hypothesis H₀** (no difference / no association) with an alternative H₁ using a **p-value** (reject H₀ if p < 0.05).",
    visual: "test-picker",
    points: [
      ["(i) Two independent groups → independent two-sample t-test", "Scores are **numerical** and there are exactly **two groups** (e.g. boys vs girls, Section A vs B). The t-test compares the two means: H₀: μ₁ = μ₂. t = (x̄₁ − x̄₂) / √(s₁²/n₁ + s₂²/n₂)."],
      ["Why not repeated tests for (ii)", "Running several t-tests for three groups inflates the chance of a false positive (Type I error), so a single test is needed."],
      ["(ii) Three groups → one-way ANOVA", "Scores are numerical, one categorical factor with **three or more groups** (e.g. three teaching methods). ANOVA compares **between-group variance to within-group variance** (F = MS_between / MS_within): H₀: μ₁ = μ₂ = μ₃. A post-hoc test (Tukey) then shows which groups differ."],
      ["(iii) Two categorical attributes → Chi-square test of independence", "Both variables are **categorical** (e.g. Gender × Pass/Fail). It compares **observed counts** in a contingency table with **expected counts** if independent: χ² = Σ (O − E)² / E. H₀: the attributes are independent."],
      ["Assumptions", "t-test and ANOVA: roughly normal data, similar variances, independent observations. Chi-square: expected count ≥ 5 in each cell."],
    ],
    table: {
      head: ["Case", "Variables", "Test", "H₀"],
      rows: [
        ["(i) 2 groups' average", "Numeric × 2-level category", "**Independent t-test**", "μ₁ = μ₂"],
        ["(ii) 3 groups' average", "Numeric × 3-level category", "**One-way ANOVA**", "μ₁ = μ₂ = μ₃"],
        ["(iii) Association", "Categorical × categorical", "**Chi-square (χ²)**", "Independent"],
      ],
    },
    end: "The test is chosen by the **type of variables** and the **number of groups**: t-test for two means, ANOVA for three or more means, chi-square for categories.",
  }),
  L(29, "stats", "Explain the purpose of a t-test, one-way ANOVA and Chi-Square test. For each, state the type of variables or research question for which it is commonly used.", {
    def: "**Hypothesis tests** decide, from sample data, whether a difference or relationship is **statistically significant**: if the **p-value < 0.05**, the null hypothesis H₀ is rejected.",
    visual: "test-picker",
    points: [
      ["t-test: purpose", "Compares the **means of two groups** (or a sample mean with a known value) to see if they differ significantly. Uses the t-distribution; suitable for small samples."],
      ["t-test: variables & question", "One **numerical** dependent variable, one **categorical** variable with **two levels**. *Kinds:* one-sample, independent two-sample, paired. *Question:* \"Do students taught online score differently from those taught offline?\""],
      ["One-way ANOVA: purpose", "Compares the **means of three or more groups** at once, using the **F-ratio** = variance between groups ÷ variance within groups, avoiding many t-tests."],
      ["ANOVA: variables & question", "One **numerical** dependent variable, one **categorical** factor with **3+ levels**. *Question:* \"Does average yield differ among three fertilisers?\""],
      ["Chi-square: purpose", "Tests whether two **categorical** variables are **associated (dependent)**, comparing observed and expected frequencies: χ² = Σ (O − E)² / E. Also used for goodness of fit."],
      ["Chi-square: variables & question", "Two **categorical** variables in a contingency table (counts). *Question:* \"Is the choice of course related to gender?\""],
    ],
    table: {
      head: ["Test", "Compares", "Variables", "Statistic"],
      rows: [
        ["t-test", "2 means", "Numeric + 2-group category", "t"],
        ["One-way ANOVA", "3+ means", "Numeric + 3+-group category", "F"],
        ["Chi-square", "Frequencies / association", "Categorical + categorical", "χ²"],
      ],
    },
    end: "t-test and ANOVA compare **means** of a numerical variable; chi-square compares **counts** of categorical variables.",
  }),
  L(43, "stats", "Describe the role of feature relationships in reducing redundant inputs. Explain how highly correlated attributes may affect a model-building process.", {
    def: "**Feature relationships** are the correlations or dependencies among input attributes. When two inputs are **highly correlated (|r| > 0.8)** they carry **almost the same information**, which is called **redundancy or multicollinearity**.",
    visual: "heatmap",
    points: [
      ["Finding redundancy", "A **correlation matrix / heatmap** of all features shows pairs with |r| close to 1 (e.g. height in cm and height in inches, or total marks and percentage)."],
      ["Reducing redundant inputs", "From each highly correlated pair, **keep one** (the one more related to the target, or easier to collect) and drop the other; or combine them using **PCA** or an average. Variance Inflation Factor (VIF > 10) also flags redundancy."],
      ["Effect 1: unstable coefficients", "In linear / logistic regression, multicollinearity makes coefficients **unstable and hard to interpret**: they may change sign or size with small data changes, and their standard errors grow."],
      ["Effect 2: overfitting & cost", "Extra redundant features increase **dimensionality**, training time and memory, and raise the risk of **overfitting** without improving accuracy."],
      ["Effect 3: misleading importance", "Importance gets split between correlated features, so each looks less important than it really is."],
      ["Benefit of removal", "A smaller set of independent features gives **simpler, faster, more interpretable and more generalisable** models. Tree-based models are less affected, but still benefit."],
    ],
    end: "Studying feature relationships lets us remove duplicated information, giving stable and interpretable models.",
  }),

  /* ================================================================ EDA */
  S(15, "eda", "What is the purpose of examining a box plot during an initial analysis of a dataset?", {
    def: "A **box plot (box-and-whisker plot)** summarises a numerical variable by its **five-number summary: minimum, Q1, median, Q3, maximum**.",
    visual: "iqr",
    list: [
      "Shows the **centre (median), spread (IQR = box length) and skewness** of the data at a glance.",
      "Points beyond the whiskers (1.5 × IQR) are **outliers**; several box plots side by side compare groups.",
    ],
  }),
  L(30, "eda", "Describe how a histogram, box plot, scatter plot, pair plot and heatmap can provide complementary insights during exploratory data analysis.", {
    def: "**Exploratory data analysis (EDA)** uses summary statistics and **visualisations** to understand a dataset's distributions, outliers and relationships before modelling. Each plot answers a different question, so together they give a complete picture.",
    visual: "eda-charts",
    points: [
      ["Histogram: distribution of one variable", "Bars show how many values fall in each range (bin). Reveals the **shape**: normal, skewed, bimodal, and the range. *e.g. most students scored 60–70.*"],
      ["Box plot: spread & outliers", "Shows the **median, quartiles, IQR and outliers** of one variable; side-by-side box plots compare groups (marks by section)."],
      ["Scatter plot: relationship of two variables", "Each point is one record (x, y); shows **direction, strength and form** (linear / curved) of a relationship and clusters. *e.g. study hours vs marks.*"],
      ["Pair plot: all pairwise relationships", "A grid of scatter plots for every pair of numerical variables, with histograms on the diagonal; gives a quick **overview of many variables** at once, coloured by class."],
      ["Heatmap: correlation matrix", "Colour-coded matrix of **correlation coefficients**; quickly highlights strongly related (redundant) features and those related to the target."],
      ["Complementary", "Histogram and box plot are **univariate** (one variable); scatter is **bivariate**; pair plot and heatmap are **multivariate**. Box plot finds outliers that a scatter plot then explains."],
    ],
    table: {
      head: ["Plot", "Variables", "Main insight"],
      rows: [
        ["Histogram", "1 numeric", "Shape, skewness, modality"],
        ["Box plot", "1 numeric (+ groups)", "Median, spread, outliers"],
        ["Scatter plot", "2 numeric", "Relationship, trend"],
        ["Pair plot", "Many numeric", "All pairwise relations + distributions"],
        ["Heatmap", "Correlation matrix", "Strength of all correlations"],
      ],
    },
    end: "Used together, these plots move from single variables to relationships among all variables, guiding cleaning, feature selection and model choice.",
  }),
  L(31, "eda", "Outline a practical EDA procedure for a newly collected dataset. Include checks for data quality, distribution, unusual observations and relationships among attributes.", {
    def: "**Exploratory data analysis (EDA)** is the **first, systematic investigation of a dataset** using statistics and plots to check its quality, understand its distributions, detect anomalies and discover relationships, before formal modelling.",
    visual: "eda-steps",
    points: [
      ["1. Understand the structure", "Load data (pd.read_csv), check shape (rows × columns), head(), column names, data types (info()) and the meaning of each attribute; identify the target variable."],
      ["2. Data-quality checks", "Count **missing values** (isnull().sum()), **duplicates** (duplicated()), wrong data types (numbers stored as text), inconsistent labels (\"M\"/\"Male\") and impossible values (age < 0)."],
      ["3. Summary statistics", "describe(): mean, median, standard deviation, min, max, quartiles for numeric columns; value_counts() for categories (also checks class balance)."],
      ["4. Distributions (univariate)", "**Histograms / density plots** for numeric variables (skewness, normality); **bar charts** for categorical ones."],
      ["5. Unusual observations", "**Box plots**, the **IQR rule** and **z-scores (|z| > 3)** to detect outliers; decide whether they are errors or genuine."],
      ["6. Relationships (bi/multivariate)", "**Scatter plots** and **pair plots** for numeric pairs, **correlation heatmap** for all pairs, grouped box plots / cross-tabs for category vs target."],
      ["7. Summarise findings", "Record insights, data problems and next actions (cleaning, transformations, feature ideas) to guide preprocessing and modelling."],
    ],
    end: "A disciplined EDA (structure → quality → statistics → distribution → outliers → relationships → summary) prevents garbage-in-garbage-out and shapes the whole model.",
  }),

  /* ================================================================ SUPERVISED / UNSUPERVISED */
  S(4, "ml", "Differentiate learning from labelled examples and discovering groups in data without labels.", {
    def: SUP_DEF,
    visual: "sup-unsup",
    table: {
      head: ["Supervised learning", "Unsupervised learning"],
      rows: [
        ["Uses **labelled** data (input + correct output)", "Uses **unlabelled** data (input only)"],
        ["Goal: **predict** labels / values", "Goal: **find groups / patterns**"],
        ["Classification, regression", "Clustering, association, dimensionality reduction"],
        ["e.g. spam detection (decision tree)", "e.g. customer segmentation (K-means)"],
      ],
    },
  }),
  S(10, "ml", "How does a classification task differ from a task that estimates a continuous numerical value?", {
    def: "**Classification** predicts a **discrete class label** (category); **regression** predicts a **continuous numerical value**. Both are supervised learning.",
    visual: "reg-vs-class",
    table: {
      head: ["Classification", "Regression"],
      rows: [
        ["Output: category (Spam / Not spam)", "Output: number (house price ₹ 52.4 L)"],
        ["Algorithms: logistic regression, decision tree", "Algorithms: linear regression"],
        ["Metrics: accuracy, precision, recall, F1", "Metrics: MAE, RMSE, R²"],
      ],
    },
  }),
  L(32, "ml", "Explain supervised and unsupervised machine learning and illustrate each approach with a relevant real-world problem and one suitable algorithm.", {
    def: "**Machine learning** lets computers **learn patterns from data** instead of being explicitly programmed. " + SUP_DEF,
    visual: "sup-unsup",
    points: [
      ["Supervised learning: idea", "The training data contains **input features (X) and the correct output (y)**. The algorithm learns a function f(X) ≈ y, like a student learning with a teacher, and then predicts y for new inputs. Performance is checked against known answers."],
      ["Supervised: types", "**Classification** (discrete output: spam / not spam, pass / fail) and **regression** (continuous output: price, temperature)."],
      ["Supervised: real-world example", "**E-mail spam detection**: thousands of e-mails labelled spam / not spam train a **decision tree** (or logistic regression / Naive Bayes) that labels new e-mails. Also: predicting house prices with **linear regression**."],
      ["Unsupervised learning: idea", "Data has **only inputs, no labels**. The algorithm discovers **hidden structure**: groups of similar records, associations or a compressed representation. There is no 'correct answer' to compare with."],
      ["Unsupervised: types", "**Clustering** (K-means, hierarchical), **association rules** (Apriori: \"bread → butter\"), **dimensionality reduction** (PCA)."],
      ["Unsupervised: real-world example", "**Customer segmentation**: a shop groups customers by spending and visit frequency using **K-means clustering**, finding segments like 'budget', 'regular' and 'premium' for targeted offers."],
    ],
    table: {
      head: ["Basis", "Supervised", "Unsupervised"],
      rows: [
        ["Data", "Labelled", "Unlabelled"],
        ["Goal", "Predict output", "Discover structure"],
        ["Tasks", "Classification, regression", "Clustering, association, PCA"],
        ["Evaluation", "Accuracy, RMSE vs true labels", "Cluster quality (silhouette), harder"],
        ["Example", "Spam filter: decision tree", "Customer segments: K-means"],
      ],
    },
    end: "Use supervised learning when past answers are known and must be predicted; use unsupervised learning to explore and group data with no answers.",
  }),
  L(33, "ml", "Compare regression and classification tasks with respect to the nature of their target values, expected outputs and practical applications.", {
    def: "**Regression** and **classification** are the two kinds of **supervised learning**: regression predicts a **continuous quantity**, classification predicts a **discrete category**.",
    visual: "reg-vs-class",
    points: [
      ["Nature of target", "Regression: **continuous numeric** target (any real value in a range, e.g. 52.37). Classification: **categorical** target with a fixed set of classes (binary: yes/no; multi-class: A/B/C)."],
      ["Expected output", "Regression outputs a **number** (predicted price, temperature). Classification outputs a **class label**, often with a **probability** (spam with probability 0.93)."],
      ["What the model learns", "Regression learns a **best-fit line / curve** through the points; classification learns a **decision boundary** that separates the classes."],
      ["Algorithms", "Regression: linear, polynomial, decision-tree regressor, random-forest regressor. Classification: logistic regression, decision tree, KNN, SVM, Naive Bayes."],
      ["Evaluation", "Regression: **MAE, MSE, RMSE, R²** (size of error). Classification: **accuracy, precision, recall, F1, confusion matrix** (correct vs wrong labels)."],
      ["Applications", "Regression: house prices, sales forecasting, crop yield, a student's marks. Classification: spam detection, disease diagnosis, loan approval, pass/fail prediction."],
    ],
    table: {
      head: ["Basis", "Regression", "Classification"],
      rows: [
        ["Target", "Continuous number", "Discrete category"],
        ["Output", "e.g. ₹ 52.4 lakh", "e.g. Spam / Not spam"],
        ["Learns", "Best-fit line / curve", "Decision boundary"],
        ["Metrics", "MAE, RMSE, R²", "Accuracy, precision, recall, F1"],
        ["Example", "Predict marks", "Predict pass / fail"],
      ],
    },
    end: "The **type of target** decides the task: \"how much / how many?\" is regression, \"which class?\" is classification.",
  }),
  L(46, "ml", "Discuss how the choice between supervised and unsupervised learning depends on the availability of labelled examples and the objective of the analysis.", {
    def: SUP_DEF + " The choice between them depends mainly on **(1) whether labelled examples exist** and **(2) whether the goal is prediction or exploration**.",
    visual: "sup-unsup",
    points: [
      ["Labels available + goal is prediction", "Use **supervised learning**. With past loans marked 'defaulted / repaid', train a classifier to predict default for new applicants."],
      ["No labels + goal is exploration", "Use **unsupervised learning** to discover structure, e.g. clustering customers by purchase behaviour when no segments are defined."],
      ["Cost of labelling", "Labels often need experts (doctors marking X-rays), so they are costly and slow. When labels are scarce, unsupervised methods or **semi-supervised** learning (few labels + many unlabelled) are used."],
      ["Objective decides too", "Even with labels, if the aim is to **understand natural groupings** or detect anomalies (fraud patterns not yet known), unsupervised methods are used."],
      ["Evaluation", "Supervised results can be measured precisely against true labels; unsupervised results are harder to validate and need domain interpretation."],
      ["Combining both", "Clusters found by unsupervised learning can become labels or features for a later supervised model (e.g. segment → churn prediction)."],
    ],
    table: {
      head: ["Situation", "Labels?", "Objective", "Choose"],
      rows: [
        ["Predict exam pass / fail", "Yes", "Predict", "Supervised (classification)"],
        ["Forecast sales", "Yes", "Predict number", "Supervised (regression)"],
        ["Group customers", "No", "Explore groups", "Unsupervised (clustering)"],
        ["Find unusual transactions", "No / few", "Detect anomalies", "Unsupervised / semi-supervised"],
      ],
    },
    end: "Labelled data + prediction goal → supervised; unlabelled data + discovery goal → unsupervised.",
  }),

  /* ================================================================ MODELS */
  L(34, "models", "Explain the basic working principle of a linear regression model and identify a suitable problem in which it can be applied.", {
    def: "**Linear regression** is a supervised learning algorithm that models the relationship between a **dependent variable y** and one or more **independent variables x** by fitting a **straight line ŷ = b₀ + b₁x** that best fits the data.",
    visual: "linreg",
    points: [
      ["Model equation", "ŷ = b₀ + b₁x, where **b₀ = intercept** (value of y when x = 0) and **b₁ = slope** (change in y for one-unit increase in x). Multiple regression: ŷ = b₀ + b₁x₁ + b₂x₂ + …"],
      ["Residual (error)", "For each point, error eᵢ = yᵢ − ŷᵢ, the vertical distance between the actual point and the line."],
      ["Least-squares principle", "The best line is the one that **minimises the sum of squared errors** SSE = Σ (yᵢ − ŷᵢ)². This gives b₁ = Σ(x − x̄)(y − ȳ) / Σ(x − x̄)² and b₀ = ȳ − b₁x̄."],
      ["Worked example", "Hours studied x = 1, 2, 3, 4, 5; marks y = 20, 40, 50, 40, 50. x̄ = 3, ȳ = 40, Σ(x−x̄)(y−ȳ) = 60, Σ(x−x̄)² = 10 → b₁ = **6**, b₀ = 40 − 6 × 3 = **22**. Line: **Marks = 22 + 6 × Hours**; for 6 hours, predicted marks = 58."],
      ["Assumptions", "Linear relationship, independent errors, constant error variance, roughly normal errors, little multicollinearity."],
      ["Evaluation", "R² (share of variance explained), MAE, RMSE."],
      ["Suitable problems", "Predicting **house price** from area, **sales** from advertising spend, **crop yield** from rainfall, **marks** from study hours: wherever the output is a continuous number linearly related to inputs."],
    ],
    end: "Linear regression is simple, fast and interpretable: the slope directly tells how much the output changes per unit of input.",
  }),
  L(35, "models", "Describe how logistic regression produces predictions for a categorical outcome. Contrast its purpose with that of linear regression.", {
    def: "**Logistic regression** is a supervised **classification** algorithm that predicts the **probability that an input belongs to a class** by passing a linear combination of inputs through the **sigmoid (logistic) function**, then applying a threshold.",
    visual: "sigmoid",
    points: [
      ["Step 1: linear score", "Compute z = b₀ + b₁x₁ + b₂x₂ + … (same form as linear regression); z can be any real number."],
      ["Step 2: sigmoid", "Convert z into a probability: **p = σ(z) = 1 / (1 + e^(−z))**, which always lies between **0 and 1** (S-shaped curve; z = 0 gives p = 0.5)."],
      ["Step 3: threshold", "If p ≥ 0.5 predict class **1** (e.g. spam), else class **0** (not spam). The threshold can be tuned (e.g. 0.3 for disease screening)."],
      ["Training", "Coefficients are learned by **maximum likelihood** (minimising log-loss / cross-entropy), not least squares."],
      ["Interpretation", "Each coefficient changes the **log-odds**: log(p / (1 − p)) = z."],
      ["Example", "Predict whether a student **passes** from study hours: z = −4 + 1.2 × hours; for 5 hours, z = 2, p = 1 / (1 + e⁻²) ≈ **0.88** → Pass."],
    ],
    table: {
      head: ["Basis", "Linear regression", "Logistic regression"],
      rows: [
        ["Purpose", "Predict a **continuous value**", "Predict a **class / probability**"],
        ["Output", "Any real number (−∞ to +∞)", "Probability 0–1 → class label"],
        ["Function", "Straight line ŷ = b₀ + b₁x", "Sigmoid 1 / (1 + e^(−z))"],
        ["Fitting", "Least squares (minimise SSE)", "Maximum likelihood (log-loss)"],
        ["Metrics", "RMSE, R²", "Accuracy, precision, recall, F1"],
        ["Example", "House price", "Spam / not spam"],
      ],
    },
    end: "Despite its name, logistic regression is a **classification** method: it squeezes a linear score into a probability and labels by threshold.",
  }),
  L(36, "models", "Explain how a decision tree makes a prediction by repeatedly dividing data into smaller groups. Use a simple example to illustrate the process.", {
    def: "A **decision tree** is a supervised learning model with a **flowchart-like tree structure**: each **internal node tests an attribute**, each **branch is an outcome of the test**, and each **leaf node gives a class label (or value)**. It predicts by **recursively splitting** the data into purer groups.",
    visual: "dtree-loan",
    points: [
      ["Root node", "Holds the whole training dataset. The algorithm picks the attribute that **best separates** the classes."],
      ["Choosing the split", "Purity is measured by **Entropy / Information Gain** (ID3, C4.5) or **Gini index** (CART). The attribute giving the highest information gain (largest drop in impurity) is chosen."],
      ["Recursive partitioning", "The data is divided into subsets by the chosen attribute's values; the same process is repeated on each subset with the remaining attributes (**divide and conquer**)."],
      ["Stopping", "Splitting stops when a node is pure (all one class), no attributes are left, or a limit is reached (max depth, min samples). The node becomes a **leaf** with the majority class."],
      ["Making a prediction", "A new record starts at the root and follows the branches matching its attribute values until it reaches a leaf, whose label is the prediction."],
      ["Example: loan approval", "Root: *Income > ₹50,000?* If **No** → *Has a guarantor?* Yes → Approve, No → Reject. If **Yes** → *Credit score good?* Yes → Approve, No → Reject. An applicant with income ₹60,000 and good credit goes Yes → Yes → **Approve**."],
      ["Pruning", "Removing weak branches avoids **overfitting** to the training data."],
    ],
    end: "A decision tree turns data into simple if–then rules, which makes it easy to understand and explain.",
  }),
  L(37, "models", "A decision tree is used to decide whether an email is spam or legitimate. Explain how the model can use input attributes to reach a class decision.", {
    def: "A **decision tree classifier** reaches a decision by testing **one input attribute at each node** and following the matching branch from the root to a **leaf**, which holds the class label (**Spam** or **Legitimate**).",
    visual: "dtree-spam",
    points: [
      ["Input attributes (features)", "Extracted from each e-mail: contains words like 'free', 'win', 'offer'; number of links; sender in contacts; has attachment; number of capital letters / '!'; sender's domain."],
      ["Training", "Using many labelled e-mails, the algorithm chooses at each node the attribute with the **highest information gain / lowest Gini** for separating spam from legitimate mail. E.g. *contains 'free'* may split best at the root."],
      ["Root test", "**Contains spam words?** Yes → left branch; No → right branch."],
      ["Next tests", "Yes branch: **Sender in contacts?** Yes → Legitimate; No → Spam. No branch: **More than 3 links?** Yes → Spam; No → Legitimate."],
      ["Reaching the decision", "A new e-mail \"WIN a FREE phone\" from an unknown sender: spam words = Yes → sender in contacts = No → leaf **Spam**. A colleague's e-mail with 1 link: spam words = No → links > 3 = No → **Legitimate**."],
      ["Why it works well", "Rules are **transparent** (if spam words and unknown sender → spam), handle numerical and categorical features, and need little preprocessing. Pruning prevents overfitting."],
    ],
    end: "The tree converts attribute tests into a chain of if–then rules; the leaf reached by an e-mail's path gives its class.",
  }),
  L(47, "models", "Compare a decision tree and a linear regression model in terms of their learning approach, output and suitable use cases.", {
    def: "A **decision tree** learns **if–then splitting rules** that divide the data into regions; **linear regression** learns a **single straight-line (linear) equation** ŷ = b₀ + b₁x₁ + … that fits all the data.",
    visual: "tree-vs-line",
    points: [
      ["Learning approach", "Tree: **recursive partitioning**, greedily choosing the attribute and split with the best information gain / Gini (or least variance for regression trees). Linear regression: **least squares**, choosing coefficients that minimise the sum of squared errors."],
      ["Shape of the model", "Tree: a **step-like (piecewise constant)** function; it can capture non-linear relationships and interactions. Linear regression: a **straight line / plane**; it assumes a linear relationship."],
      ["Output", "Tree: a **class label** (classification tree) or the **mean value of a leaf** (regression tree). Linear regression: a **continuous number** from the equation."],
      ["Interpretability", "Tree: rules readable by anyone (flowchart). Linear regression: coefficients show the effect of each input."],
      ["Data handling", "Tree: handles numerical and categorical data, no scaling needed, robust to outliers, but can **overfit** (needs pruning). Linear regression: needs numerical/encoded input, sensitive to outliers and multicollinearity."],
      ["Suitable use cases", "Tree: loan approval, spam detection, medical diagnosis rules, non-linear data. Linear regression: price, sales or marks prediction where the relationship is roughly linear and trends must be extrapolated."],
    ],
    table: {
      head: ["Basis", "Decision tree", "Linear regression"],
      rows: [
        ["Learning", "Recursive splitting (Gini / entropy)", "Least squares"],
        ["Form", "Tree of if–then rules", "Equation ŷ = b₀ + b₁x"],
        ["Task", "Classification and regression", "Regression only"],
        ["Output", "Class or leaf mean", "Continuous value"],
        ["Relationship", "Non-linear OK", "Linear assumed"],
        ["Weakness", "Overfitting", "Outliers, non-linearity"],
        ["Use case", "Loan approval, spam", "House price, sales"],
      ],
    },
    end: "Choose linear regression for simple, linear numeric prediction, and a decision tree for rule-based or non-linear problems, especially classification.",
  }),

  /* ================================================================ EVALUATION */
  S(14, "eval", "Why may accuracy alone give an incomplete picture of a classifier's performance?", {
    def: "**Accuracy** = correct predictions ÷ total predictions = (TP + TN) / (TP + TN + FP + FN).",
    visual: "imbalance",
    list: [
      "On **imbalanced data** it misleads: if 95 of 100 e-mails are legitimate, a model that always says 'legitimate' is **95 % accurate but catches no spam** (recall = 0).",
      "It ignores the **type of error** (FP vs FN), so **precision, recall and F1** are also needed.",
    ],
  }),
  L(38, "eval", "A spam detector correctly identifies 80 spam messages, wrongly labels 15 legitimate messages as spam, and fails to identify 10 spam messages. Determine TP, FP and FN, and calculate precision and recall.", {
    def: CM_DEF + " **Precision = TP / (TP + FP)** (how many predicted spam are really spam); **Recall = TP / (TP + FN)** (how many actual spam were caught).",
    visual: "confusion-38",
    points: [
      ["Positive class", "**Spam** is the positive class."],
      ["True Positives (TP)", "Spam correctly identified as spam = **80**."],
      ["False Positives (FP)", "Legitimate messages wrongly labelled spam = **15**."],
      ["False Negatives (FN)", "Spam messages missed (labelled legitimate) = **10**."],
      ["Precision", "TP / (TP + FP) = 80 / (80 + 15) = 80 / 95 = **0.842 ≈ 84.2 %**"],
      ["Recall", "TP / (TP + FN) = 80 / (80 + 10) = 80 / 90 = **0.889 ≈ 88.9 %**"],
      ["(Extra) F1-score", "2 × P × R / (P + R) = 2 × 0.842 × 0.889 / (0.842 + 0.889) = **0.865**"],
      ["Interpretation", "84.2 % of messages flagged as spam really are spam (15.8 % false alarms); the detector catches 88.9 % of all spam (11.1 % slips through)."],
    ],
    table: {
      head: ["", "Predicted Spam", "Predicted Legitimate"],
      rows: [
        ["Actual Spam", "**TP = 80**", "**FN = 10**"],
        ["Actual Legitimate", "**FP = 15**", "TN (not given)"],
      ],
    },
    end: "**TP = 80, FP = 15, FN = 10; Precision = 0.842, Recall = 0.889.**",
  }),
  L(39, "eval", "Using a suitable example, explain how accuracy, precision, recall and F1-score describe different aspects of classification performance.", {
    def: "Classification metrics are computed from the **confusion matrix** (TP, FP, FN, TN); each describes a **different aspect** of how a classifier is right or wrong.",
    visual: "confusion-39",
    intro: "**Example:** a disease test on **100 patients**: 10 actually ill. The model gives **TP = 8, FN = 2, FP = 10, TN = 80**.",
    points: [
      ["Accuracy: overall correctness", "(TP + TN) / total = (8 + 80) / 100 = **0.88**. The share of all predictions that are correct. Good when classes are balanced, but hides which class the errors are in."],
      ["Precision: quality of positive predictions", "TP / (TP + FP) = 8 / 18 = **0.44**. *Of those predicted ill, how many really are?* Low precision means many **false alarms**. Important when false positives are costly (spam filter deleting real mail)."],
      ["Recall (sensitivity): coverage of actual positives", "TP / (TP + FN) = 8 / 10 = **0.80**. *Of those really ill, how many did we catch?* Low recall means **missed cases**. Important when false negatives are costly (disease, fraud)."],
      ["F1-score: balance of precision and recall", "2PR / (P + R) = 2 × 0.44 × 0.80 / 1.24 = **0.57**. The harmonic mean is high only if both are high; useful for **imbalanced** data and for comparing models with one number."],
      ["What the example shows", "88 % accuracy looks good, but precision 44 % reveals that more than half of the 'ill' predictions are wrong: each metric tells a different story."],
    ],
    table: {
      head: ["Metric", "Formula", "Question answered", "Value"],
      rows: [
        ["Accuracy", "(TP+TN) / All", "How often is the model right?", "0.88"],
        ["Precision", "TP / (TP+FP)", "Are positive predictions trustworthy?", "0.44"],
        ["Recall", "TP / (TP+FN)", "Are actual positives found?", "0.80"],
        ["F1-score", "2PR / (P+R)", "Balance of P and R?", "0.57"],
      ],
    },
    end: "Accuracy shows overall correctness, precision guards against false alarms, recall against misses, and F1 balances the two.",
  }),
  L(40, "eval", "Explain why a model should be assessed using more than one evaluation measure. Discuss the limitations of relying only on the proportion of correct predictions.", {
    def: "**Model evaluation** measures how well a model performs on unseen data. The **proportion of correct predictions is accuracy** = (TP + TN) / total; one number cannot describe every kind of error, so **several complementary measures** are used.",
    visual: "imbalance",
    points: [
      ["Limitation 1: class imbalance", "With 95 legitimate and 5 fraud cases, a model predicting 'legitimate' for everything is **95 % accurate** yet detects **no fraud**: recall = 0."],
      ["Limitation 2: hides error types", "Accuracy treats a false positive and a false negative as equal, but their costs differ: missing a cancer case (FN) is far worse than a false alarm (FP)."],
      ["Limitation 3: threshold & confidence", "Accuracy depends on one threshold (0.5) and ignores how confident the predictions are; **ROC-AUC** evaluates all thresholds."],
      ["Limitation 4: no per-class view", "In multi-class problems a high overall accuracy can hide a class that is always misclassified."],
      ["Why several measures", "**Precision** (trust in positive predictions), **recall** (coverage of actual positives), **F1** (balance), **confusion matrix** (full error picture), **ROC-AUC** (ranking ability), and for regression **RMSE / MAE / R²**. Together they reflect the real cost of errors."],
      ["Choosing by goal", "Medical screening → maximise recall; spam filter → high precision; balanced need → F1."],
    ],
    end: "A good evaluation uses the confusion matrix plus metrics that match the business cost of each type of error, never accuracy alone.",
  }),
  L(41, "eval", "Differentiate classification evaluation measures from RMSE. Explain the type of prediction task for which RMSE is appropriate.", {
    def: "**Classification measures** (accuracy, precision, recall, F1) count **correct vs incorrect class labels**. **RMSE (Root Mean Squared Error)** measures the **average size of the error between predicted and actual numerical values**: **RMSE = √[ Σ (yᵢ − ŷᵢ)² / n ]**.",
    visual: "rmse",
    table: {
      head: ["Basis", "Classification measures", "RMSE"],
      rows: [
        ["Task", "Classification (discrete labels)", "**Regression** (continuous values)"],
        ["Based on", "Confusion matrix counts (TP, FP, FN, TN)", "Numeric differences yᵢ − ŷᵢ"],
        ["Range", "0 to 1 (or 0–100 %)", "0 to ∞, in the target's units"],
        ["Better when", "Higher", "**Lower** (0 = perfect)"],
        ["Error view", "Right or wrong only", "How far off; large errors penalised more"],
        ["Example", "Spam filter: precision 0.84", "House price: RMSE = ₹2.1 lakh"],
      ],
    },
    points: [
      ["When RMSE is appropriate", "For **regression tasks** predicting a continuous quantity: house prices, temperature, sales, marks, demand."],
      ["Worked example", "Actual 3, 5, 7; predicted 2, 5, 9 → errors 1, 0, −2 → squares 1, 0, 4 → mean = 5/3 = 1.667 → **RMSE = √1.667 ≈ 1.29**."],
      ["Properties", "Same unit as the target (easy to interpret); squaring **penalises large errors** heavily, so it is sensitive to outliers (MAE is more robust)."],
    ],
    end: "Classification metrics ask \"was the label right?\"; RMSE asks \"by how much was the number off?\", so RMSE suits regression.",
  }),
  L(42, "eval", "A model gives very high accuracy but performs poorly in identifying the minority class. Explain why this can happen and recommend more informative evaluation measures.", {
    def: "**Class imbalance** is when one class (the **majority**) has far more samples than another (the **minority**), e.g. 99 % genuine vs 1 % fraudulent transactions. Accuracy is then dominated by the majority class.",
    visual: "imbalance",
    points: [
      ["Why it happens", "Accuracy = (TP + TN) / total. When almost all samples are negative, **TN dominates**, so predicting the majority class for everyone still gives very high accuracy."],
      ["Example", "1000 transactions, 990 genuine, 10 fraud. A model that always predicts 'genuine': TN = 990, FN = 10, TP = 0 → **accuracy = 99 %**, but **recall for fraud = 0 %**."],
      ["Model bias", "Learning algorithms minimise overall error, so they learn to favour the majority class; the minority pattern is treated as noise."],
      ["Recommended: precision, recall, F1 for the minority class", "**Recall** shows how many minority cases are caught; **precision** shows how many alarms are real; **F1** balances both."],
      ["Recommended: confusion matrix & balanced accuracy", "The confusion matrix shows errors per class; **balanced accuracy** = average recall of the classes (here (1 + 0) / 2 = 50 %)."],
      ["Recommended: ROC-AUC / PR-AUC", "Evaluate ranking across thresholds; the **precision-recall curve** is especially informative for rare classes. Also Matthews correlation coefficient (MCC)."],
      ["Fixes", "Resampling (**oversampling / SMOTE**, undersampling), class weights, adjusting the threshold."],
    ],
    end: "With imbalanced data, report minority-class **recall, precision and F1** (plus the confusion matrix), not accuracy alone.",
  }),

  /* ================================================================ APPLICATIONS */
  S(11, "apps", "Name four sectors or practical domains in which data science techniques are commonly applied.", {
    def: "Data science is applied wherever **large data supports decisions**.",
    visual: "apps",
    list: [
      "**Healthcare**: disease prediction, medical-image diagnosis.",
      "**Banking & finance**: fraud detection, credit scoring.",
      "**E-commerce & retail**: recommendations, demand forecasting.",
      "**Transport**: route optimisation, ride pricing. Also education, agriculture, social media.",
    ],
  }),
  L(48, "apps", "Explain how a data science team can communicate analytical findings to non-technical stakeholders. Mention suitable visual or reporting tools.", {
    def: "**Communicating findings (data storytelling)** is presenting the results of analysis in a **clear, simple and actionable** form, so that **non-technical decision-makers** understand what the data says and what to do.",
    visual: "dashboard",
    points: [
      ["Know the audience", "Focus on what managers care about (cost, revenue, risk, time), not algorithms; avoid jargon like 'p-value' or 'F1': say \"the model catches 9 out of 10 frauds\"."],
      ["Lead with the key message", "Start with the conclusion and recommendation (**bottom line up front**), then the supporting evidence."],
      ["Tell a story", "Problem → what we found → why it matters → recommended action, with a real example or customer case."],
      ["Use simple, suitable visuals", "Bar charts for comparisons, line charts for trends, pie / stacked bars for shares, maps for regions; one message per chart, clear titles and labels, highlight the important bar."],
      ["Dashboards & reports", "Interactive **dashboards** in **Power BI, Tableau, Google Looker Studio** for KPIs; written reports / slide decks in **PowerPoint**, **Excel** charts; **Jupyter notebooks** or Streamlit apps for technical peers."],
      ["Show uncertainty honestly", "Give ranges and limitations simply (\"sales will rise 8–12 %\") so decisions are realistic."],
      ["Make it actionable", "End with specific recommendations, expected impact and next steps; invite feedback and questions."],
    ],
    end: "Good communication turns analysis into action: a clear story with simple visuals is more valuable than a complex model nobody understands.",
  }),
  L(49, "apps", "A college wants to analyse student performance and identify learners who may need academic support. Describe how a data science workflow could be applied to this problem, including data preparation, analysis and model evaluation.", {
    def: "A **data science workflow** applies the lifecycle (**define → collect → prepare → explore → model → evaluate → communicate**) to a real problem; here, to **predict students at risk of poor performance** so that support can be given early.",
    visual: "student-workflow",
    points: [
      ["1. Problem definition", "Goal: identify students likely to **fail or score below 40 %** in the semester. Target: *At-risk (Yes/No)*, a **classification** problem. Success = high **recall** (catch most at-risk students)."],
      ["2. Data collection", "From the college ERP / LMS: attendance %, internal-test marks, assignment submissions, previous semester GPA, LMS logins, background (hostel/day scholar, travel distance), past final results as labels."],
      ["3. Data preparation", "Impute missing marks (median), remove duplicates, fix inconsistent names, treat outliers (attendance > 100 %), **one-hot encode** categorical fields (branch, hostel), **scale** numerical ones (Min–Max), create features (average internal marks, attendance trend). Split into **train / test (80:20)**."],
      ["4. Exploratory analysis", "Histograms of marks, box plots of marks by attendance band, scatter plot of attendance vs marks, correlation heatmap; e.g. attendance < 60 % strongly linked to failing; chi-square test for hostel vs result."],
      ["5. Modelling", "Train **logistic regression** and a **decision tree** (readable rules like \"attendance < 65 % and internal < 12 → at risk\"); compare them."],
      ["6. Model evaluation", "Use a **confusion matrix**, **precision, recall, F1** (accuracy alone misleads, since at-risk students are a minority); prefer the model with higher **recall**. Cross-validation checks stability."],
      ["7. Communication & action", "A **Power BI dashboard** for teachers listing at-risk students and their key factors; mentoring, remedial classes, counselling; retrain each semester and monitor results."],
    ],
    end: "The workflow converts routine academic data into early warnings, so the college can support students **before** they fail, and measure whether the support works.",
  }),
  L(50, "apps", "Discuss four practical application areas of data science and explain the type of data-driven decisions that can be supported in each area.", {
    def: "**Applications of data science** are the real-world domains in which data analysis and machine learning convert large volumes of data into **better, faster, evidence-based decisions**.",
    visual: "apps",
    points: [
      ["1. Healthcare", "**Data:** patient records, lab tests, medical images, wearables. **Decisions:** early disease prediction (diabetes, heart risk), diagnosis from X-rays/MRI, which patients need intensive care, hospital bed and staff planning, drug discovery."],
      ["2. Banking & finance", "**Data:** transactions, credit history, market prices. **Decisions:** **fraud detection** (block a suspicious card payment in real time), **credit scoring** (approve/reject a loan, set its interest rate), risk management, algorithmic trading."],
      ["3. E-commerce & retail", "**Data:** purchases, browsing clicks, ratings, inventory. **Decisions:** **product recommendations** (\"customers also bought\"), dynamic pricing, demand forecasting and stock levels, customer segmentation for targeted offers, churn prevention."],
      ["4. Transportation & logistics", "**Data:** GPS, traffic, bookings, weather. **Decisions:** fastest routes (Google Maps), ride pricing and ETA (Uber/Ola surge), delivery-route optimisation, predictive maintenance of vehicles, airline scheduling."],
      ["(Also) Education & agriculture", "Identify at-risk students, personalise learning; predict crop yield, detect plant disease from images, decide irrigation and fertiliser use."],
    ],
    table: {
      head: ["Area", "Typical data", "Decision supported", "Technique"],
      rows: [
        ["Healthcare", "Records, images", "Who is at high risk?", "Classification, deep learning"],
        ["Banking", "Transactions", "Is this payment fraud? Give loan?", "Classification, anomaly detection"],
        ["E-commerce", "Clicks, purchases", "What to recommend? How much stock?", "Recommenders, forecasting"],
        ["Transport", "GPS, traffic", "Best route? Fare?", "Optimisation, regression"],
      ],
    },
    end: "In every area, data science replaces guesswork with evidence: predicting, recommending and optimising decisions at scale.",
  }),
];

const ids = (...x: number[]) => x.map((n) => `qb${n}`);

export const ds: SubjectContent = {
  topics,
  questions,
  crash: {
    must: {
      intro: ["qb16", "qb18"],
      data: ["qb17"],
      prep: ["qb19", "qb22"],
      clean: ["qb24", "qb23"],
      stats: ["qb28", "qb27"],
      eda: ["qb30", "qb31"],
      ml: ["qb32", "qb33"],
      models: ["qb34", "qb36"],
      eval: ["qb38", "qb39"],
      apps: ["qb49", "qb50"],
    },
  },
  scheme: {
    total: 50,
    time: "As per university schedule",
    rows: [
      { label: "Q1 · Compulsory", calc: "2 marks × 5", marks: 10, note: "Short answers: definition + 2 points (a small table for 'differentiate')" },
      { label: "Q2–Q5 · Descriptive", calc: "5 marks × 8", marks: 40, note: "Each question has 3 parts: answer any 2. Numericals: formula, every step, final answer boxed" },
    ],
  },
  papers: [
    {
      id: "a",
      title: "Model paper · Set A",
      sections: [
        { label: "Q1", instruction: "Answer all (compulsory)", marks: "2 × 5 = 10", ids: ids(1, 2, 3, 4, 5) },
        { label: "Q2", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids(16, 17, 19) },
        { label: "Q3", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids(22, 24, 26) },
        { label: "Q4", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids(28, 30, 32) },
        { label: "Q5", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids(34, 38, 48) },
      ],
    },
    {
      id: "b",
      title: "Model paper · Set B",
      sections: [
        { label: "Q1", instruction: "Answer all (compulsory)", marks: "2 × 5 = 10", ids: ids(6, 7, 8, 9, 10) },
        { label: "Q2", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids(18, 20, 21) },
        { label: "Q3", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids(23, 25, 27) },
        { label: "Q4", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids(29, 31, 33) },
        { label: "Q5", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids(35, 39, 49) },
      ],
    },
    {
      id: "c",
      title: "Model paper · Set C",
      sections: [
        { label: "Q1", instruction: "Answer all (compulsory)", marks: "2 × 5 = 10", ids: ids(11, 12, 13, 14, 15) },
        { label: "Q2", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids(43, 44, 45) },
        { label: "Q3", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids(36, 37, 46) },
        { label: "Q4", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids(40, 41, 42) },
        { label: "Q5", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids(47, 50, 19) },
      ],
    },
  ],
};
