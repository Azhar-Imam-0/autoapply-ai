-- Canonical question styles and source registry seed data.
insert into public.exam_question_styles(style_code,style_name,response_mode,description,applicable_exams) values
('single_correct','Single correct option','objective','One best answer from four or five options.','{RBI_GRADE_B,SEBI_GRADE_A,NABARD_GRADE_A}'),
('multiple_statement','Multiple statement evaluation','objective','Evaluate each statement and choose the correct combination.','{RBI_GRADE_B,SEBI_GRADE_A,NABARD_GRADE_A}'),
('assertion_reason','Assertion and reason','objective','Evaluate assertion, reason and whether the reason explains the assertion.','{RBI_GRADE_B,SEBI_GRADE_A,NABARD_GRADE_A}'),
('match_following','Match the following','objective','Match institutions, functions, schemes, reports, terms or data.','{RBI_GRADE_B,SEBI_GRADE_A,NABARD_GRADE_A}'),
('chronology','Chronological order','objective','Arrange events, policy changes, committees or milestones in sequence.','{RBI_GRADE_B,SEBI_GRADE_A,NABARD_GRADE_A}'),
('incorrect_pair','Identify incorrectly matched pair','objective','Find the incorrectly matched institution, scheme, report or function.','{RBI_GRADE_B,SEBI_GRADE_A,NABARD_GRADE_A}'),
('application_caselet','Application or caselet','objective','Apply a concept or interpret a short scenario before selecting an answer.','{RBI_GRADE_B,SEBI_GRADE_A,NABARD_GRADE_A}'),
('data_interpretation','Data and chart interpretation','objective','Interpret a table, chart, index, percentage or economic dataset.','{RBI_GRADE_B,SEBI_GRADE_A,NABARD_GRADE_A}'),
('numerical','Numerical or calculation','objective','Solve a calculation using a formula, ratio, rate or financial/economic data.','{RBI_GRADE_B,SEBI_GRADE_A,NABARD_GRADE_A}'),
('descriptive_short','Short descriptive answer','descriptive','Write a concise, structured answer with explanation and examples.','{RBI_GRADE_B,SEBI_GRADE_A,NABARD_GRADE_A}'),
('descriptive_long','Long analytical answer','descriptive','Develop an argument with context, analysis, evidence and conclusion.','{RBI_GRADE_B,SEBI_GRADE_A,NABARD_GRADE_A}'),
('essay','Essay writing','descriptive','Write a coherent essay with introduction, arguments, evidence and conclusion.','{RBI_GRADE_B,SEBI_GRADE_A,NABARD_GRADE_A}'),
('precis','Precis writing','descriptive','Condense a passage while preserving its central meaning.','{RBI_GRADE_B,SEBI_GRADE_A,NABARD_GRADE_A}'),
('comprehension','Reading comprehension','objective','Answer questions based on a supplied passage.','{RBI_GRADE_B,SEBI_GRADE_A,NABARD_GRADE_A}')
on conflict(style_code) do nothing;

insert into public.exam_source_registry(source_name,source_type,url,authority_level,exam_codes,subjects,notes) values
('RBI official website','official_exam','https://www.rbi.org.in/',1,'{RBI_GRADE_B}','{Recruitment,Phase I,ESI,Finance,Management,Notifications,Reports}','Primary authority for RBI notifications, publications and policy facts.'),
('SEBI official website','official_exam','https://www.sebi.gov.in/',1,'{SEBI_GRADE_A}','{Recruitment,Regulations,Circulars,Reports,Investor Education}','Primary authority for SEBI recruitment and securities-market facts.'),
('NABARD official website','official_exam','https://www.nabard.org/',1,'{NABARD_GRADE_A}','{Recruitment,ARD,Rural Development,Reports,Financial Inclusion}','Primary authority for NABARD recruitment, rural development and agriculture publications.'),
('NABARD Grade A 2025 detailed recruitment advertisement','official_exam','https://www.nabard.org/auth/writereaddata/CareerNotices/0512255230Final%20Advertisement%20Grade%20A%20%28RDBS%2C%20Legal%2C%20P%26SS%29%202025%20%281%29.pdf',1,'{NABARD_GRADE_A}','{Recruitment,Prelims,Mains,ESI,ARD}','Latest detailed NABARD notification directly verified in this research pass.'),
('SEBI Grade A 2026 advance intimation','official_exam','https://www.sebi.gov.in/sebi_data/careerfiles/dec-2026/1798022178792.pdf',1,'{SEBI_GRADE_A}','{Recruitment,Streams,Eligibility}','Advance intimation only; detailed advertisement announced for 29 January 2027.'),
('PIB','official_government','https://pib.gov.in/',2,'{RBI_GRADE_B,SEBI_GRADE_A,NABARD_GRADE_A}','{Government Schemes,Policy,Ministries}','Verify operative scheme details with ministry guidelines.'),
('MoSPI','official_government','https://mospi.gov.in/',1,'{RBI_GRADE_B,NABARD_GRADE_A}','{GDP,CPI,IIP,Employment,Statistics}','Primary source for national statistical releases.'),
('Ministry of Finance','official_government','https://finmin.gov.in/',1,'{RBI_GRADE_B,SEBI_GRADE_A,NABARD_GRADE_A}','{Budget,Financial Sector,Public Finance}','Primary source for finance ministry policy and budget documents.'),
('Ministry of Agriculture and Farmers Welfare','official_government','https://agriwelfare.gov.in/',1,'{NABARD_GRADE_A}','{Agriculture,Farmer Welfare,Agri Schemes}','Primary source for agriculture schemes and policy.'),
('Ministry of Rural Development','official_government','https://rural.gov.in/',1,'{NABARD_GRADE_A}','{Rural Development,Employment,SHGs}','Primary source for rural development programmes.'),
('Economic Survey of India','official_government','https://www.indiabudget.gov.in/economicsurvey/',1,'{RBI_GRADE_B,NABARD_GRADE_A}','{ESI,Macroeconomics,Development,Public Finance}','Core official source for economic context and data.'),
('Union Budget','official_government','https://www.indiabudget.gov.in/',1,'{RBI_GRADE_B,SEBI_GRADE_A,NABARD_GRADE_A}','{Budget,Fiscal Policy,Taxation}','Primary source for budget documents and expenditure data.'),
('IMF','international_org','https://www.imf.org/',2,'{RBI_GRADE_B,NABARD_GRADE_A}','{Global Economy,World Economic Outlook,Financial Stability}','Use original reports and note release vintage and forecast period.'),
('World Bank','international_org','https://www.worldbank.org/',2,'{RBI_GRADE_B,NABARD_GRADE_A}','{Development,Poverty,Global Economy}','Use original reports and methodology notes.'),
('FAO','international_org','https://www.fao.org/',2,'{NABARD_GRADE_A}','{Agriculture,Food Security,Rural Development}','Primary international source for agriculture and food security.'),
('EduTap','coaching_institute','https://edutap.in/',5,'{RBI_GRADE_B,SEBI_GRADE_A,NABARD_GRADE_A}','{Concept Teaching,Practice,Revision}','Secondary pedagogy reference only; independently verify facts and question provenance.'),
('ixamBee','coaching_institute','https://www.ixambee.com/',5,'{RBI_GRADE_B,SEBI_GRADE_A,NABARD_GRADE_A}','{Concept Teaching,Practice,Mock Tests}','Secondary pedagogy and practice reference only.'),
('Oliveboard','coaching_institute','https://www.oliveboard.in/',5,'{RBI_GRADE_B,SEBI_GRADE_A,NABARD_GRADE_A}','{Mock Tests,Practice,Exam Analysis}','Secondary practice reference; memory-based questions must be labelled.'),
('Adda247','coaching_institute','https://www.adda247.com/',5,'{RBI_GRADE_B,SEBI_GRADE_A,NABARD_GRADE_A}','{Current Affairs,Concept Teaching,Practice}','Secondary pedagogy reference only.'),
('Testbook','coaching_institute','https://testbook.com/',5,'{RBI_GRADE_B,SEBI_GRADE_A,NABARD_GRADE_A}','{Practice,Mock Tests,Exam Analysis}','Secondary practice reference; reconstructed questions are not official papers.')
on conflict(url) do nothing;
