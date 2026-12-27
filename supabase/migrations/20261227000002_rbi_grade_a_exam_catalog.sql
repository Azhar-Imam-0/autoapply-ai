-- RBI Grade A (General, Combined Seniority Group Cadre) PY 2026
-- Source: RBI official recruitment notice and Appendix II.
insert into public.exam_catalog(exam_code,exam_name,recruiting_body,exam_level,active,current_pattern_year,official_homepage)
values('RBI_GRADE_A','RBI Grade A Officer (General, CSG Cadre)','Reserve Bank of India','national',true,2026,'https://www.rbi.org.in/scripts/Bs_viewcontent.aspx?Id=5241')
on conflict(exam_code) do update set exam_name=excluded.exam_name,recruiting_body=excluded.recruiting_body,active=true,current_pattern_year=excluded.current_pattern_year,official_homepage=excluded.official_homepage;
insert into public.rbi_gk_syllabus_items(section,paper,subject,topic,subtopic,priority,source_basis,status,sort_order,exam_code,stream,phase,official_source_url)
select v.section,v.paper,v.subject,v.topic,v.subtopic,v.priority,v.source_basis,'not_started',v.sort_order,'RBI_GRADE_A','General (CSG Cadre)',v.phase,'https://www.rbi.org.in/scripts/Bs_viewcontent.aspx?Id=5241'
from (values
('general_awareness','CBT Paper I','Reasoning','Reasoning ability','Logical reasoning, analytical reasoning, puzzles, seating arrangements, syllogisms, inequalities, coding-decoding, input-output and critical reasoning','core','Official notice specifies Reasoning; detailed topics are a preparation map, not a verbatim chapter list',701,'Phase I · CBT Paper I'),
('general_awareness','CBT Paper I','Quantitative Aptitude','Quantitative aptitude','Arithmetic, percentages, ratio, averages, profit and loss, time-work, time-distance, number series and approximation','core','Official notice specifies Quantitative Aptitude; detailed topics are a preparation map',702,'Phase I · CBT Paper I'),
('general_awareness','CBT Paper I','Data Analysis and Interpretation','Data analysis and interpretation','Tables, bar charts, line graphs, pie charts, caselet DI, mixed graphs, data sufficiency and basic statistics','core','Official notice specifies Quantitative Aptitude including Data Analysis and Interpretation',703,'Phase I · CBT Paper I'),
('general_awareness','CBT Paper I','English Language','English language','Reading comprehension, vocabulary, grammar, sentence correction, para jumbles, cloze tests and verbal ability','core','Official notice specifies English Language; detailed topics are a preparation map',704,'Phase I · CBT Paper I'),
('general_awareness','CBT Paper I','General Awareness','General awareness','Current affairs, Indian economy, banking and financial sector, RBI and regulatory updates, government policies, reports, indices and national/international developments','core','Official notice specifies General Awareness; detailed topics are a preparation map',705,'Phase I · CBT Paper I'),
('stream_general','CBT Paper II','English Language (Descriptive)','Essay and précis writing','Two short essays and one précis; comprehension of a topic, structured argument, clarity, grammar, précis condensation and keyboard-based typing','core','Official Appendix II: descriptive English paper with two short essays and one précis',706,'Phase I · CBT Paper II')
) as v(section,paper,subject,topic,subtopic,priority,source_basis,sort_order,phase)
where not exists(select 1 from public.rbi_gk_syllabus_items x where x.exam_code='RBI_GRADE_A' and x.paper=v.paper and x.subject=v.subject and x.topic=v.topic);

update public.rbi_gk_syllabus_items set phase='Phase I · CBT Paper I' where exam_code='RBI_GRADE_A' and paper='CBT Paper I';
update public.rbi_gk_syllabus_items set phase='Phase I · CBT Paper II' where exam_code='RBI_GRADE_A' and paper='CBT Paper II';

-- Additional chapter-level preparation map for each officially named CBT subject.
-- These chapter names are study navigation aids; the RBI notice specifies the broad test areas.
insert into public.rbi_gk_syllabus_items(section,paper,subject,topic,subtopic,priority,source_basis,status,sort_order,exam_code,stream,phase,official_source_url)
select v.section,v.paper,v.subject,v.topic,v.subtopic,v.priority,v.source_basis,'not_started',v.sort_order,'RBI_GRADE_A','General (CSG Cadre)',v.phase,'https://www.rbi.org.in/scripts/Bs_viewcontent.aspx?Id=5241'
from (values
('general_awareness','CBT Paper I','Reasoning','Puzzles and seating arrangements','Linear, circular, floor-based, box-based and scheduling puzzles; single and double-row seating','core','Preparation map aligned to Reasoning',711,'Phase I · CBT Paper I'),
('general_awareness','CBT Paper I','Reasoning','Syllogisms and logical deductions','Venn diagrams, possibility cases, conclusions and statement-based deductions','high','Preparation map aligned to Reasoning',712,'Phase I · CBT Paper I'),
('general_awareness','CBT Paper I','Reasoning','Inequalities and order relations','Direct and coded inequalities, ranking, order and comparison problems','high','Preparation map aligned to Reasoning',713,'Phase I · CBT Paper I'),
('general_awareness','CBT Paper I','Reasoning','Coding, decoding and input-output','Letter/number coding, alphanumeric series and machine input-output patterns','high','Preparation map aligned to Reasoning',714,'Phase I · CBT Paper I'),
('general_awareness','CBT Paper I','Reasoning','Critical and analytical reasoning','Assumptions, inferences, arguments, cause-effect and statement-conclusion','high','Preparation map aligned to Reasoning',715,'Phase I · CBT Paper I'),
('general_awareness','CBT Paper I','Quantitative Aptitude','Arithmetic and commercial mathematics','Percentages, ratio, averages, profit and loss, interest, mixtures and partnership','core','Preparation map aligned to Quantitative Aptitude',716,'Phase I · CBT Paper I'),
('general_awareness','CBT Paper I','Quantitative Aptitude','Time, work and motion','Time and work, pipes and cisterns, speed, distance, trains and boats','high','Preparation map aligned to Quantitative Aptitude',717,'Phase I · CBT Paper I'),
('general_awareness','CBT Paper I','Quantitative Aptitude','Number series and approximation','Missing and wrong number series, simplification, approximation and quadratic equations','high','Preparation map aligned to Quantitative Aptitude',718,'Phase I · CBT Paper I'),
('general_awareness','CBT Paper I','Data Analysis and Interpretation','Tabular and graphical data interpretation','Tables, bar graphs, line graphs, pie charts, mixed charts and caselet-based DI','core','Preparation map aligned to Quantitative Aptitude including DI',719,'Phase I · CBT Paper I'),
('general_awareness','CBT Paper I','Data Analysis and Interpretation','Data sufficiency and statistics','Data sufficiency, averages, weighted averages, percentage change and elementary statistics','high','Preparation map aligned to Quantitative Aptitude including DI',720,'Phase I · CBT Paper I'),
('general_awareness','CBT Paper I','English Language','Reading comprehension','Main idea, inference, tone, vocabulary in context and passage-based questions','core','Preparation map aligned to English Language',721,'Phase I · CBT Paper I'),
('general_awareness','CBT Paper I','English Language','Grammar and sentence correction','Subject-verb agreement, tenses, articles, prepositions, modifiers and error spotting','high','Preparation map aligned to English Language',722,'Phase I · CBT Paper I'),
('general_awareness','CBT Paper I','English Language','Vocabulary and verbal ability','Synonyms, antonyms, contextual usage, idioms, cloze tests and sentence completion','high','Preparation map aligned to English Language',723,'Phase I · CBT Paper I'),
('general_awareness','CBT Paper I','English Language','Para jumbles and sentence rearrangement','Logical sequencing, paragraph coherence, connectors and sentence placement','supplementary','Preparation map aligned to English Language',724,'Phase I · CBT Paper I'),
('general_awareness','CBT Paper I','General Awareness','RBI and monetary policy updates','RBI functions, monetary policy framework, MPC, policy rates, liquidity tools and key circulars','core','Preparation map aligned to General Awareness',725,'Phase I · CBT Paper I'),
('general_awareness','CBT Paper I','General Awareness','Banking and financial sector','Banking structure, regulation, financial inclusion, payment systems, NBFCs and financial markets','core','Preparation map aligned to General Awareness',726,'Phase I · CBT Paper I'),
('general_awareness','CBT Paper I','General Awareness','Indian economy and official statistics','GDP, inflation, IIP, employment, fiscal indicators, balance of payments and key datasets','core','Preparation map aligned to General Awareness',727,'Phase I · CBT Paper I'),
('general_awareness','CBT Paper I','General Awareness','Government schemes and public policy','Major central schemes, ministries, beneficiaries, funding, objectives and recent changes','high','Preparation map aligned to General Awareness',728,'Phase I · CBT Paper I'),
('general_awareness','CBT Paper I','General Awareness','Reports, indices and institutions','Economic Survey, Union Budget, RBI reports, IMF, World Bank, WTO, G20 and major indices','high','Preparation map aligned to General Awareness',729,'Phase I · CBT Paper I'),
('general_awareness','CBT Paper I','General Awareness','National and international current affairs','Important appointments, awards, summits, policy developments, science and technology and environment','high','Preparation map aligned to General Awareness',730,'Phase I · CBT Paper I'),
('stream_general','CBT Paper II','English Language (Descriptive)','Essay structure and argumentation','Introduction, thesis, logical paragraphs, evidence, examples, counterpoints and conclusion','core','Preparation map aligned to descriptive English',731,'Phase I · CBT Paper II'),
('stream_general','CBT Paper II','English Language (Descriptive)','Precis writing and summarisation','Identify central idea, remove examples/repetition, preserve meaning and write a concise title','core','Preparation map aligned to descriptive English',732,'Phase I · CBT Paper II')
) as v(section,paper,subject,topic,subtopic,priority,source_basis,sort_order,phase)
where not exists(select 1 from public.rbi_gk_syllabus_items x where x.exam_code='RBI_GRADE_A' and x.paper=v.paper and x.subject=v.subject and x.topic=v.topic);
update public.exam_question_styles set applicable_exams=array_append(applicable_exams,'RBI_GRADE_A')
where style_code in ('single_correct','multiple_statement','application_caselet','data_interpretation','numerical','essay','precis','comprehension')
and not ('RBI_GRADE_A'=any(applicable_exams));

insert into public.exam_source_registry(source_name,source_type,url,authority_level,exam_codes,subjects,verification_policy,enabled,last_verified_at,notes)
values('RBI Grade A General CSG Cadre PY 2026 official notification','official_exam','https://www.rbi.org.in/scripts/Bs_viewcontent.aspx?Id=5241',1,array['RBI_GRADE_A'],array['Reasoning','Quantitative Aptitude','Data Analysis and Interpretation','English Language','General Awareness'],'Use official notice and Appendix II as authority; chapter-wise topic map is preparation guidance.',true,now(),'Appendix II: https://rbidocs.rbi.org.in/rdocs/content/pdfs/DARODR04122026_AP2.pdf')
on conflict do nothing;
