## Featured Quantitative Portfolio

### [US–Brazil Macroeconomic Models](https://lucasfreires.dev/US-Brazil-Macro-Models/)
End-to-end empirical macroeconomics, econometrics, machine learning, and data engineering portfolio comparing monetary policy, central bank communications, exchange rates, income inequality, and cross-border macro indicators between the **United States** and **Brazil** using live official APIs (**FRED**, **Banco Central do Brasil SGS/COPOM**, and **World Bank WDI**).

![US-Brazil Macroeconomic Warehouse Dashboard](https://raw.githubusercontent.com/lubsfe/US-Brazil-Macro-Models/main/macro_sql_warehouse/outputs/us_brazil_macro_warehouse_dashboard.png)

* **Cross-Border Macro SQL Warehouse & ETL (`macro_sql_warehouse/`):** Normalized SQLite warehouse (`schema.sql`), resilient multi-API Python ETL (`26,195` observations across `16` indicators), and standalone SQL analytics (`CTEs` and window functions).
* **USD/BRL Econometric & ML Backtest (`usd_brl_modeling/`):** Newey–West HAC factor regressions and expanding-window walk-forward ML validation against the Meese–Rogoff Random Walk benchmark.
* **US–Brazil Inequality & Labor Dynamics (`inequality_labor_dynamics/`):** Modular R (`tidyverse`, `ggplot2`, `patchwork`) analysis of Gini trajectories, tail income ratios, gender participation gaps, and indexed quarterly real wages.
* **Bilingual Central Bank Sentiment (`central_bank_sentiment/`):** NLP hawkish/dovish scoring of FOMC (English) and COPOM (Portuguese) statements aligned against policy rate moves.
* **Policy Rate Transmission (`fedfunds_selic_regression.py`):** OLS regression modeling Fed Funds to Selic pass-through.

**[Explore Live Portfolio Page](https://lucasfreires.dev/US-Brazil-Macro-Models/) · [View Source Code on GitHub](https://github.com/lubsfe/US-Brazil-Macro-Models)**