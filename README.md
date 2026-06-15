# FIFA 19 — Complete Exploratory Data Analysis

A comprehensive EDA of the FIFA 19 player dataset using **NumPy**, **Pandas**, **Matplotlib**, and **Seaborn**. The notebook walks through data loading, cleaning, descriptive statistics, NumPy operations, GroupBy aggregations, and rich visualizations to uncover what drives player ratings, wages, and market value in the game.

---

## Table of Contents

- [Dataset](#dataset)
- [Project Structure](#project-structure)
- [Key Questions Explored](#key-questions-explored)
- [Tech Stack](#tech-stack)
- [Setup & Usage](#setup--usage)
- [Key Findings](#key-findings)
- [Future Work](#future-work)

---

## Dataset

The dataset used is the **FIFA 19 Complete Player Dataset**, which contains attributes for 18,207 players across 88 columns — covering demographics, club information, skill ratings, financial figures, and more.

You can find the dataset on [Kaggle](https://www.kaggle.com/datasets/javagarm/fifa-19-complete-player-dataset).

Place the CSV file at the path expected by the notebook:
```
/content/sample_data/FIFA19.csv
```
(If running locally, update the path in the notebook's loading cell accordingly.)

---

## Project Structure

```
FIFA19_EDA.ipynb   ← Main analysis notebook
README.md          ← This file
```

---

## Key Questions Explored

- How are player ratings distributed across the dataset?
- Which attributes most strongly predict a player's Overall rating?
- How do market **Value** and **Wage** differ — and why?
- Which nationalities and clubs dominate the game?
- Who are the hidden gems (high Potential, young age)?
- How do physical attributes (height, weight, preferred foot) relate to performance?

---

## Tech Stack

| Library | Purpose |
|---|---|
| `NumPy` | Array operations, statistics, eigenvalue analysis |
| `Pandas` | Data loading, cleaning, GroupBy aggregations |
| `Matplotlib` | Histograms, bar charts, scatter plots, pie charts |
| `Seaborn` | Correlation heatmap, themed styling |

---

## Setup & Usage

### Google Colab (recommended)
1. Open `FIFA19_EDA.ipynb` directly in [Google Colab](https://colab.research.google.com/).
2. Upload `FIFA19.csv` to `/content/sample_data/`.
3. Run all cells top to bottom.

### Local (Jupyter)
```bash
# Clone the repo
git clone https://github.com/<your-username>/FIFA19-EDA.git
cd FIFA19-EDA

# Install dependencies
pip install numpy pandas matplotlib seaborn

# Launch the notebook
jupyter notebook FIFA19_EDA.ipynb
```
Update the CSV path in the data-loading cell to your local path before running.

---

## Key Findings

- **Overall rating is near-perfectly symmetric** (skew = 0.07), suggesting FIFA deliberately designed a bell-shaped distribution centred around 66.
- **Only 110 of 18,207 players (0.6%) are Elite** (Overall ≥ 85) — the professional pyramid is extremely steep.
- **Reactions (r = 0.85) and Composure (r = 0.73)** are the strongest predictors of Overall rating — mental and technical attributes matter more than physical ones.
- **Value ≠ Wage**: Value is driven by age and future resale potential; Wage reflects current reputation and contract negotiations. A 19-year-old with 90+ Potential has high value but low wage.
- **England produces the most players** in the dataset, partly because FIFA includes lower-division English leagues. Serie A clubs dominate the top club rankings, with Juventus averaging 82.28.
- **Left-footed players (≈24%) earn a slight Overall premium** over right-footed players — their scarcity filters in only the best.
- **Skill attributes like Dribbling, Passing, and Ball Control are highly co-linear** — one eigenvalue accounts for ~85% of variance, meaning these skills rise and fall together.
- **Young high-potential players** identified in the notebook (Mbappé, Vinicius Jr., Dembélé) have since validated the model's predictive logic in real football.

---

## Future Work

- Build a regression model to predict player market value from skill attributes.
- Cluster players by playing style using K-Means or DBSCAN.
- Compare FIFA 19 ratings with actual 2018–19 season performance statistics.
- Extend the analysis to FIFA 20/21/22 to track rating trends over time.

---

## License

This project is for educational and portfolio purposes. The FIFA 19 dataset is sourced from Kaggle and is subject to its respective terms of use.
