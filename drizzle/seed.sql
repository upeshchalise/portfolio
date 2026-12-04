-- Run once after `npm run db:migrate`, from Neon SQL Editor or psql.
INSERT INTO profile (name, headline, introduction, location, email, github_url)
VALUES ('Upesh Chalise', 'Full-stack Developer', 'Passionate programmer and Full-Stack Developer with 2+ years of experience. Experienced in building scalable web applications and maintaining legacy systems.', 'Nepal', NULL, 'https://github.com/upeshchalise');

INSERT INTO projects (name, slug, description, demo_url, source_url, image_url, featured, published, display_order)
VALUES
  ('Portfolio', 'portfolio', 'Portfolio website built on Next.js', 'https://upeshchalise.vercel.app/', 'https://github.com/upeshchalise/portfolio', '/portfolio.png', true, true, 1),
  ('Image Things', 'image-things', 'Image manipulation app built on Next.js, Node.js and Express. Compress, convert images and more.', 'https://image-as-i-want.vercel.app/', NULL, '/image-as-i-want.png', true, true, 2);

INSERT INTO technologies (name) VALUES ('Next.js'), ('TypeScript'), ('Tailwind CSS'), ('shadcn/ui'), ('Node.js'), ('Express');

INSERT INTO project_technologies (project_id, technology_id)
SELECT p.id, t.id FROM projects p CROSS JOIN technologies t
WHERE (p.slug = 'portfolio' AND t.name IN ('Next.js', 'TypeScript', 'Tailwind CSS', 'shadcn/ui'))
   OR (p.slug = 'image-things' AND t.name IN ('Next.js', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Node.js', 'Express'));

WITH inserted AS (
  INSERT INTO experience (company, role, start_date, end_date, display_order)
  VALUES ('Cubit Inc.', 'Junior Web Developer', 'Oct. 2023', NULL, 1), ('Cubit Inc.', 'Intern', 'July 2023', 'Sep. 2023', 2)
  RETURNING id, role
)
INSERT INTO experience_bullets (experience_id, content, display_order)
SELECT id, bullet, n FROM inserted
CROSS JOIN LATERAL unnest(CASE role
  WHEN 'Junior Web Developer' THEN ARRAY['Implemented responsive designs and modern UI components with Tailwind CSS', 'Worked with various databases including PostgreSQL and MongoDB', 'Worked in platform plus project']
  ELSE ARRAY['Learned to develop web applications using Next.js, React, and Node.js']
END) WITH ORDINALITY AS bullets(bullet, n);

INSERT INTO education (title, institution, start_date, end_date, display_order)
VALUES ('Bachelors in Computer Application (BCA)', 'Samriddhi College, TU', '2022', NULL, 1), ('High School (+2)', 'Khwopa H.S.S', '2019', '2021', 2);

INSERT INTO skills (name, category, icon_key, display_order) VALUES
  ('JavaScript', 'Language', 'javascript', 1), ('TypeScript', 'Language', 'typescript', 2),
  ('React', 'Frontend', 'react', 3), ('Next.js', 'Frontend', 'nextjs', 4),
  ('Node.js', 'Backend', 'nodejs', 5), ('MongoDB', 'Database', 'mongodb', 6),
  ('PostgreSQL', 'Database', 'postgresql', 7);
