-- Careers: a position's department, key responsibilities and
-- qualifications (per language), so the careers page can group positions
-- by department and show the detail of each.

-- AlterTable
ALTER TABLE "job_position_translations" ADD COLUMN     "department" TEXT,
ADD COLUMN     "qualifications" TEXT,
ADD COLUMN     "responsibilities" TEXT;

-- Data: the positions HR sent on 1 Dec 2026 (35, Thai and English, with
-- responsibilities and qualifications) replace the 17 entered from the
-- recruitment poster earlier that day. Those 17 are recognised by their
-- Thai title and by having been created on or after 1 Dec 2026; one with
-- applications is closed rather than deleted. Nothing else is touched.
-- Chinese and Russian visitors see the English text until HR adds theirs.

UPDATE "job_positions" p SET "isOpen" = false, "updatedAt" = CURRENT_TIMESTAMP
WHERE p."createdAt" >= TIMESTAMP '2026-12-01 00:00:00'
  AND p."id" NOT LIKE 'pos_202612_%'
  AND EXISTS (SELECT 1 FROM "job_position_translations" t WHERE t."positionId" = p."id" AND t."locale" = 'th' AND t."title" IN ($q$Site Engineer$q$, $q$QC$q$, $q$Foreman$q$, $q$Site Architect$q$, $q$Safety Officer$q$, $q$Quantity Surveyor (QS)$q$, $q$เจ้าหน้าที่จัดซื้อ$q$, $q$เจ้าหน้าที่สโตร์$q$, $q$ช่างประจำโครงการ$q$, $q$ช่างสระว่ายน้ำ$q$, $q$ผู้ช่วยฝ่ายนิติบุคคล$q$, $q$นิติกร$q$, $q$ฝ่ายทรัพยากรบุคคล$q$, $q$ฝ่ายขาย$q$, $q$เชฟ$q$, $q$ฝ่ายบริการลูกค้าสัมพันธ์$q$, $q$นักศึกษาฝึกงานทุกแผนก$q$))
  AND EXISTS (SELECT 1 FROM "job_applications" a WHERE a."positionId" = p."id");

DELETE FROM "job_positions" p
WHERE p."createdAt" >= TIMESTAMP '2026-12-01 00:00:00'
  AND p."id" NOT LIKE 'pos_202612_%'
  AND EXISTS (SELECT 1 FROM "job_position_translations" t WHERE t."positionId" = p."id" AND t."locale" = 'th' AND t."title" IN ($q$Site Engineer$q$, $q$QC$q$, $q$Foreman$q$, $q$Site Architect$q$, $q$Safety Officer$q$, $q$Quantity Surveyor (QS)$q$, $q$เจ้าหน้าที่จัดซื้อ$q$, $q$เจ้าหน้าที่สโตร์$q$, $q$ช่างประจำโครงการ$q$, $q$ช่างสระว่ายน้ำ$q$, $q$ผู้ช่วยฝ่ายนิติบุคคล$q$, $q$นิติกร$q$, $q$ฝ่ายทรัพยากรบุคคล$q$, $q$ฝ่ายขาย$q$, $q$เชฟ$q$, $q$ฝ่ายบริการลูกค้าสัมพันธ์$q$, $q$นักศึกษาฝึกงานทุกแผนก$q$))
  AND NOT EXISTS (SELECT 1 FROM "job_applications" a WHERE a."positionId" = p."id");

INSERT INTO "job_positions" ("id", "employmentType", "isOpen", "sortOrder", "createdAt", "updatedAt") VALUES
('pos_202612_01', 'full_time', true, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_02', 'full_time', true, 2, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_03', 'full_time', true, 3, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_04', 'full_time', true, 4, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_05', 'full_time', true, 5, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_06', 'full_time', true, 6, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_07', 'full_time', true, 7, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_08', 'full_time', true, 8, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_09', 'full_time', true, 9, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_10', 'full_time', true, 10, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_11', 'full_time', true, 11, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_12', 'full_time', true, 12, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_13', 'full_time', true, 13, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_14', 'full_time', true, 14, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_15', 'full_time', true, 15, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_16', 'full_time', true, 16, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_17', 'full_time', true, 17, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_18', 'full_time', true, 18, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_19', 'full_time', true, 19, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_20', 'full_time', true, 20, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_21', 'full_time', true, 21, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_22', 'full_time', true, 22, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_23', 'full_time', true, 23, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_24', 'full_time', true, 24, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_25', 'full_time', true, 25, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_26', 'full_time', true, 26, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_27', 'full_time', true, 27, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_28', 'full_time', true, 28, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_29', 'full_time', true, 29, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_30', 'full_time', true, 30, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_31', 'full_time', true, 31, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_32', 'full_time', true, 32, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_33', 'full_time', true, 33, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_34', 'full_time', true, 34, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_35', 'full_time', true, 35, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
ON CONFLICT ("id") DO NOTHING;

INSERT INTO "job_position_translations" ("id", "positionId", "locale", "title", "location", "department", "responsibilities", "qualifications", "createdAt", "updatedAt") VALUES
('pos_202612_01_th', 'pos_202612_01', 'th', $q$ผู้อำนวยการฝ่ายโครงสร้าง$q$, $q$ภูเก็ต$q$, $q$ก่อสร้าง$q$, $q$• กำหนดแนวทางการออกแบบและมาตรฐานงานโครงสร้างของทุกโครงการ
• ตรวจสอบและอนุมัติแบบโครงสร้าง รายการคำนวณ และวิธีการก่อสร้าง
• กำกับดูแลผู้จัดการโครงการ วิศวกร และผู้รับเหมาให้ทำงานตามแผน
• ควบคุมงบประมาณ ระยะเวลา และความเสี่ยงของงานโครงสร้าง
• ประสานงานกับสถาปนิก ที่ปรึกษา และหน่วยงานราชการเรื่องใบอนุญาตก่อสร้าง
• รายงานความคืบหน้าและปัญหาสำคัญต่อผู้บริหารระดับสูง$q$, $q$• ป.ตรี–ป.โท วิศวกรรมโยธา/โครงสร้าง
• มีใบ กว. ระดับสามัญวิศวกรขึ้นไป
• ประสบการณ์ 10 ปีขึ้นไป โดยเป็นระดับบริหารอย่างน้อย 3 ปี
• มีภาวะผู้นำ บริหารทีมและงบประมาณได้$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_01_en', 'pos_202612_01', 'en', $q$Structural Director$q$, $q$Phuket$q$, $q$Construction$q$, $q$• Set structural design direction and standards for all projects
• Review and approve structural drawings, calculations and construction methods
• Lead project managers, engineers and contractors to plan
• Control structural budget, schedule and risks
• Coordinate with architects, consultants and authorities on building permits
• Report progress and key issues to senior management$q$, $q$• Bachelor's/Master's in Civil/Structural Engineering
• Kor Wor licence – Senior (Samanya) level or above
• 10+ years of experience, including 3+ years in management
• Strong leadership and budget management$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_02_th', 'pos_202612_02', 'th', $q$ผู้จัดการฝ่ายเทคนิค$q$, $q$ภูเก็ต$q$, $q$ก่อสร้าง$q$, $q$• กำหนดมาตรฐานเทคนิคและข้อกำหนดงานระบบ (MEP) ของโครงการ
• ตรวจสอบ Shop Drawing วัสดุ และอุปกรณ์ก่อนอนุมัติใช้งาน
• ตรวจรับงานและทดสอบระบบก่อนส่งมอบให้ลูกค้า
• วิเคราะห์และแก้ไขปัญหาทางเทคนิคที่หน้างาน
• ให้คำปรึกษาและอบรมทีมวิศวกร/ช่าง
• ดูแลงานแก้ไขข้อบกพร่องในช่วงรับประกัน (Defect)$q$, $q$• ป.ตรี วิศวกรรมโยธา/ไฟฟ้า/เครื่องกล
• มีใบ กว.
• ประสบการณ์ 7 ปีขึ้นไป (ระดับหัวหน้าอย่างน้อย 2 ปี)
• ใช้ AutoCAD และ MS Project ได้$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_02_en', 'pos_202612_02', 'en', $q$Technical Manager$q$, $q$Phuket$q$, $q$Construction$q$, $q$• Define technical and MEP standards and specifications
• Review shop drawings, materials and equipment for approval
• Inspect works and commission systems before handover
• Analyse and resolve technical issues on site
• Advise and train engineers and technicians
• Manage defect rectification during warranty$q$, $q$• Bachelor's in Civil/Electrical/Mechanical Engineering
• Kor Wor licence
• 7+ years of experience (2+ years supervisory)
• Proficient in AutoCAD and MS Project$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_03_th', 'pos_202612_03', 'th', $q$วิศวกรโครงการ$q$, $q$ภูเก็ต$q$, $q$ก่อสร้าง$q$, $q$• ควบคุมงานก่อสร้างให้ตรงตามแบบ ข้อกำหนด และแผนงาน
• วางแผนงานรายวัน/รายสัปดาห์ และจัดลำดับงานของผู้รับเหมา
• ตรวจสอบคุณภาพวัสดุและฝีมือแรงงาน พร้อมบันทึกผลตรวจ
• ตรวจสอบปริมาณงานเพื่อประกอบการเบิกจ่ายงวดงาน
• ดูแลความปลอดภัยในการทำงานตามมาตรฐาน
• จัดทำรายงานความคืบหน้า ภาพถ่าย และปัญหาหน้างาน$q$, $q$• ป.ตรี วิศวกรรมโยธาหรือที่เกี่ยวข้อง
• มีใบ กว.
• ประสบการณ์ 3 ปีขึ้นไป
• ใช้ AutoCAD, Excel ได้ มีใบขับขี่$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_03_en', 'pos_202612_03', 'en', $q$Project Engineer$q$, $q$Phuket$q$, $q$Construction$q$, $q$• Supervise works to drawings, specifications and schedule
• Plan daily/weekly works and sequence contractors
• Inspect materials and workmanship and record results
• Verify quantities for progress payments
• Enforce site safety standards
• Prepare progress reports, photos and issue logs$q$, $q$• Bachelor's in Civil or related Engineering
• Kor Wor licence
• 3+ years of experience
• AutoCAD, Excel; valid driver's licence$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_04_th', 'pos_202612_04', 'th', $q$สถาปนิก$q$, $q$ภูเก็ต$q$, $q$ก่อสร้าง$q$, $q$• ออกแบบวิลล่าและอาคารตั้งแต่แนวคิด แบบร่าง จนถึงแบบก่อสร้าง
• จัดทำแบบขออนุญาตก่อสร้างและเอกสารประกอบ
• เลือกวัสดุ สี และรายละเอียดตกแต่งให้สอดคล้องกับแบรนด์ลักชัวรี่
• จัดทำภาพ 3D และสื่อนำเสนอให้ผู้บริหาร/ลูกค้า
• ประสานงานกับวิศวกรโครงสร้าง งานระบบ และผู้รับเหมา
• ตรวจสอบงานหน้างานให้ตรงตามแบบ และแก้ไขแบบตามความต้องการลูกค้า$q$, $q$• ป.ตรี สถาปัตยกรรมศาสตร์
• มีใบอนุญาต กส. จะพิจารณาเป็นพิเศษ
• ประสบการณ์ 3 ปีขึ้นไป (งานที่พักอาศัยหรู/รีสอร์ท จะพิจารณาเป็นพิเศษ)
• ใช้ AutoCAD, SketchUp, Revit/Enscape ได้$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_04_en', 'pos_202612_04', 'en', $q$Architect$q$, $q$Phuket$q$, $q$Construction$q$, $q$• Design villas/buildings from concept to construction drawings
• Prepare building permit drawings and documents
• Select materials, colours and finishes to luxury brand standards
• Produce 3D renders and presentations for management/clients
• Coordinate with structural/MEP engineers and contractors
• Inspect site works and revise designs to client requests$q$, $q$• Bachelor's in Architecture
• Kor Sor licence preferred
• 3+ years of experience (luxury residential/resort preferred)
• AutoCAD, SketchUp, Revit/Enscape$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_05_th', 'pos_202612_05', 'th', $q$โฟร์แมน$q$, $q$ภูเก็ต$q$, $q$ก่อสร้าง$q$, $q$• มอบหมายและควบคุมงานช่างและแรงงานประจำวัน
• ตรวจสอบงานให้ตรงตามแบบและมาตรฐานคุณภาพ
• ตรวจรับวัสดุ ควบคุมการใช้วัสดุ และลดการสูญเสีย
• ดูแลความปลอดภัย การใช้อุปกรณ์ป้องกัน และความสะอาดหน้างาน
• บันทึกจำนวนแรงงานและความคืบหน้าประจำวัน
• รายงานปัญหาหน้างานต่อวิศวกรโครงการ$q$, $q$• ปวช.–ปวส. ช่างก่อสร้าง/โยธา
• ประสบการณ์ควบคุมงานก่อสร้าง 5 ปีขึ้นไป
• อ่านแบบก่อสร้างได้
• ปกครองทีมงานได้ และทำงานประจำไซต์ในภูเก็ตได้$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_05_en', 'pos_202612_05', 'en', $q$Foreman$q$, $q$Phuket$q$, $q$Construction$q$, $q$• Assign and supervise daily work of technicians and labourers
• Check works against drawings and quality standards
• Receive materials, control usage and minimise waste
• Ensure safety, PPE use and site cleanliness
• Record daily manpower and progress
• Report site issues to the project engineer$q$, $q$• Vocational/High Vocational Certificate in Construction/Civil
• 5+ years of site supervision
• Able to read construction drawings
• Able to lead a team; on-site in Phuket$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_06_th', 'pos_202612_06', 'th', $q$ช่างประจำโครงการ$q$, $q$ภูเก็ต$q$, $q$ก่อสร้าง$q$, $q$• ปฏิบัติงานก่อสร้าง ติดตั้ง และซ่อมแซมตามที่ได้รับมอบหมาย
• ติดตั้งและซ่อมบำรุงงานระบบไฟฟ้า ประปา หรือเครื่องกล
• อ่านแบบและทำงานตามขนาด/ตำแหน่งที่กำหนด
• ดูแล ซ่อมบำรุง และจัดเก็บเครื่องมือ
• ปฏิบัติตามกฎความปลอดภัยและสวมอุปกรณ์ป้องกัน
• สอนงานและควบคุมผู้ช่วยช่าง$q$, $q$• ปวช.–ปวส. ช่างไฟฟ้า/ช่างก่อสร้าง/ช่างกล หรือมีประสบการณ์เทียบเท่า
• ประสบการณ์ 2 ปีขึ้นไป
• มีใบรับรองฝีมือแรงงาน จะพิจารณาเป็นพิเศษ
• ขยัน อดทน ทำงานเป็นทีมได้$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_06_en', 'pos_202612_06', 'en', $q$Project Technician$q$, $q$Phuket$q$, $q$Construction$q$, $q$• Carry out construction, installation and repairs as assigned
• Install and maintain electrical, plumbing or mechanical systems
• Read drawings and work to specified dimensions
• Maintain and store tools properly
• Follow safety rules and wear PPE
• Guide and supervise assistant technicians$q$, $q$• Vocational certificate in Electrical/Construction/Mechanics or equivalent experience
• 2+ years of experience
• Skill standard certificate is an advantage
• Hard-working team player$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_07_th', 'pos_202612_07', 'th', $q$ผู้ช่วยช่าง$q$, $q$ภูเก็ต$q$, $q$ก่อสร้าง$q$, $q$• ช่วยช่างเตรียมวัสดุ เครื่องมือ และพื้นที่ทำงาน
• ขนย้ายวัสดุก่อสร้างภายในไซต์งาน
• ช่วยงานผสม ตัด ขุด และติดตั้งตามที่ได้รับมอบหมาย
• ทำความสะอาดหน้างานหลังเลิกงาน
• ปฏิบัติตามกฎความปลอดภัย
• เรียนรู้งานช่างเพื่อพัฒนาฝีมือ$q$, $q$• ไม่จำกัดวุฒิการศึกษา
• ไม่จำเป็นต้องมีประสบการณ์ (มีจะพิจารณาเป็นพิเศษ)
• สุขภาพแข็งแรง ทำงานกลางแจ้งได้
• พร้อมเรียนรู้งาน$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_07_en', 'pos_202612_07', 'en', $q$Assistant Technician$q$, $q$Phuket$q$, $q$Construction$q$, $q$• Prepare materials, tools and work areas for technicians
• Move construction materials around site
• Assist with mixing, cutting, digging and installation
• Clean work area at end of day
• Follow safety rules
• Learn trade skills on the job$q$, $q$• No education requirement
• No experience required (experience is an advantage)
• Physically fit; able to work outdoors
• Willing to learn$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_08_th', 'pos_202612_08', 'th', $q$แอดมินไซต์งาน$q$, $q$ภูเก็ต$q$, $q$ก่อสร้าง$q$, $q$• จัดทำและจัดเก็บเอกสารประจำไซต์งาน
• บันทึกเวลาทำงานแรงงานและจัดทำสรุปค่าแรง
• จัดทำใบขอซื้อ ใบขออนุมัติ และติดตามสถานะ
• จัดทำรายงานประจำวัน/สัปดาห์ และภาพถ่ายความคืบหน้า
• ประสานงานระหว่างไซต์งาน สำนักงาน และผู้รับเหมา
• ดูแลวัสดุสำนักงานและงานธุรการทั่วไปของไซต์$q$, $q$• ปวส.–ป.ตรี ทุกสาขา
• ประสบการณ์งานธุรการ 1 ปีขึ้นไป (งานก่อสร้าง จะพิจารณาเป็นพิเศษ)
• ใช้ Excel, Word ได้ดี
• ละเอียด รอบคอบ$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_08_en', 'pos_202612_08', 'en', $q$Site Administrator$q$, $q$Phuket$q$, $q$Construction$q$, $q$• Prepare and file site documents
• Record labour timesheets and wage summaries
• Raise purchase requests/approvals and track status
• Prepare daily/weekly reports and progress photos
• Coordinate between site, office and contractors
• Handle site office supplies and general admin$q$, $q$• High Vocational Certificate–Bachelor's in any field
• 1+ year of admin experience (construction preferred)
• Proficient in Excel and Word
• Detail-oriented$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_09_th', 'pos_202612_09', 'th', $q$ผู้อำนวยการฝ่ายขาย$q$, $q$ภูเก็ต$q$, $q$ขาย การตลาด และไอที$q$, $q$• กำหนดกลยุทธ์ราคา และเป้าหมายการขายรายปี/รายไตรมาส
• บริหาร พัฒนา และติดตามผลงานทีมขาย
• สร้างและดูแลเครือข่ายเอเจนต์และพันธมิตรทั้งในและต่างประเทศ
• ดูแลลูกค้า VIP และปิดการขายรายใหญ่
• วางแผนร่วมกับฝ่ายการตลาดสำหรับงานเปิดตัวและโรดโชว์
• วิเคราะห์ตลาด คู่แข่ง และรายงานยอดขายต่อผู้บริหาร$q$, $q$• ป.ตรีขึ้นไป บริหารธุรกิจ/การตลาด หรือที่เกี่ยวข้อง
• ประสบการณ์ขายอสังหาริมทรัพย์ระดับพรีเมียม 8 ปีขึ้นไป (บริหารทีม 3 ปีขึ้นไป)
• ภาษาอังกฤษดีเยี่ยม (ภาษาที่สามจะพิจารณาเป็นพิเศษ)
• มีเครือข่ายลูกค้า/เอเจนต์ต่างชาติ$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_09_en', 'pos_202612_09', 'en', $q$Sales Director$q$, $q$Phuket$q$, $q$Sales, Marketing & IT$q$, $q$• Set pricing strategy and annual/quarterly sales targets
• Manage, develop and monitor the sales team
• Build local/international agent and partner networks
• Handle VIP clients and close major deals
• Plan launches and roadshows with marketing
• Analyse market/competitors and report sales to management$q$, $q$• Bachelor's or above in Business/Marketing or related
• 8+ years in premium real estate sales (3+ years managing teams)
• Excellent English (third language a plus)
• Established international client/agent network$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_10_th', 'pos_202612_10', 'th', $q$เจ้าหน้าที่ขายและบริการลูกค้า$q$, $q$ภูเก็ต$q$, $q$ขาย การตลาด และไอที$q$, $q$• ตอบรับและติดตามลูกค้าที่สนใจ (Leads) จากทุกช่องทาง
• นำเสนอโครงการและนำชมวิลล่าตัวอย่าง
• ให้ข้อมูลราคา เงื่อนไขการชำระ และสิทธิประโยชน์
• ประสานงานการจอง ทำสัญญา และโอนกรรมสิทธิ์
• ดูแลลูกค้าหลังการขายและรับเรื่องร้องเรียน
• บันทึกข้อมูลลูกค้าในระบบ CRM และรายงานผลการขาย$q$, $q$• ป.ตรี ทุกสาขา
• ประสบการณ์งานขาย/บริการลูกค้า 1–2 ปี
• ภาษาอังกฤษดี ใช้ Excel และเครื่องมือ AI ได้
• บุคลิกดี มีใจรักบริการ$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_10_en', 'pos_202612_10', 'en', $q$Sales & Customer Support Executive$q$, $q$Phuket$q$, $q$Sales, Marketing & IT$q$, $q$• Respond to and follow up leads from all channels
• Present projects and conduct show-villa tours
• Advise on pricing, payment terms and benefits
• Coordinate reservations, contracts and transfers
• Provide after-sales support and handle complaints
• Update CRM and report sales results$q$, $q$• Bachelor's in any field
• 1–2 years in sales/customer service
• Good English; Excel and AI tools
• Presentable and service-minded$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_11_th', 'pos_202612_11', 'th', $q$ผู้ประสานงานฝ่ายขาย$q$, $q$ภูเก็ต$q$, $q$ขาย การตลาด และไอที$q$, $q$• จัดทำใบเสนอราคา สัญญาจอง และเอกสารการขาย
• ติดตามการชำระเงินดาวน์และงวดชำระของลูกค้า
• ประสานงานระหว่างลูกค้า ฝ่ายขาย ฝ่ายบัญชี และฝ่ายกฎหมาย
• จัดตารางนัดหมายนำชมโครงการ
• จัดทำรายงานยอดขายและสต็อกยูนิตคงเหลือ
• จัดเก็บเอกสารลูกค้าอย่างเป็นระบบ$q$, $q$• ป.ตรี ทุกสาขา
• ประสบการณ์งานประสานงานขาย 1 ปีขึ้นไป
• ภาษาอังกฤษดี ใช้ Excel ได้ดี
• ละเอียด รอบคอบ$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_11_en', 'pos_202612_11', 'en', $q$Sales Coordinator$q$, $q$Phuket$q$, $q$Sales, Marketing & IT$q$, $q$• Prepare quotations, reservation agreements and sales documents
• Track down payments and instalments
• Coordinate between clients, sales, accounting and legal
• Schedule site visits
• Prepare sales and unit availability reports
• Maintain organised client files$q$, $q$• Bachelor's in any field
• 1+ year as sales coordinator
• Good English; strong Excel
• Detail-oriented$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_12_th', 'pos_202612_12', 'th', $q$เจ้าหน้าที่การตลาด$q$, $q$ภูเก็ต$q$, $q$ขาย การตลาด และไอที$q$, $q$• วางแผนการตลาดและงบประมาณรายเดือน/รายไตรมาส
• บริหารโซเชียลมีเดีย เว็บไซต์ และคอนเทนต์ภาษาไทย/อังกฤษ
• วางแผนและดูแลโฆษณาออนไลน์ (Meta, Google) เพื่อสร้าง Leads
• จัดกิจกรรม งานเปิดตัว และร่วมงานแสดงสินค้า
• ประสานงานกับเอเจนซี่ ช่างภาพ และสื่อมวลชน
• วิเคราะห์ผลแคมเปญและรายงาน KPI$q$, $q$• ป.ตรี การตลาด นิเทศศาสตร์ หรือที่เกี่ยวข้อง
• ประสบการณ์ 2 ปีขึ้นไป (Digital Marketing จะพิจารณาเป็นพิเศษ)
• ใช้ Meta Ads, Google Ads และเครื่องมือ AI ได้
• ภาษาอังกฤษดี$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_12_en', 'pos_202612_12', 'en', $q$Marketing Executive$q$, $q$Phuket$q$, $q$Sales, Marketing & IT$q$, $q$• Plan monthly/quarterly marketing and budget
• Manage social media, website and Thai/English content
• Run online ads (Meta, Google) to generate leads
• Organise events, launches and exhibitions
• Coordinate with agencies, photographers and media
• Analyse campaigns and report KPIs$q$, $q$• Bachelor's in Marketing, Communication Arts or related
• 2+ years of experience (digital marketing preferred)
• Meta Ads, Google Ads and AI tools
• Good English$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_13_th', 'pos_202612_13', 'th', $q$กราฟิกดีไซเนอร์$q$, $q$ภูเก็ต$q$, $q$ขาย การตลาด และไอที$q$, $q$• ออกแบบสื่อโฆษณาออนไลน์และโซเชียลมีเดีย
• ออกแบบโบรชัวร์ ป้าย และสื่อสิ่งพิมพ์ของโครงการ
• จัดทำสื่อนำเสนอโครงการและ Sales Kit
• ตกแต่งภาพถ่ายและภาพ 3D เพื่อใช้ในการตลาด
• ตัดต่อวิดีโอสั้นสำหรับโซเชียลมีเดีย
• ควบคุมการใช้ CI และอัตลักษณ์แบรนด์ให้ถูกต้อง$q$, $q$• ป.ตรี ศิลปกรรม ออกแบบ หรือที่เกี่ยวข้อง
• ประสบการณ์ 2 ปีขึ้นไป พร้อม Portfolio
• ใช้ Adobe Photoshop, Illustrator, InDesign ได้ดี
• ตัดต่อวิดีโอได้ จะพิจารณาเป็นพิเศษ$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_13_en', 'pos_202612_13', 'en', $q$Graphic Designer$q$, $q$Phuket$q$, $q$Sales, Marketing & IT$q$, $q$• Design online ads and social media posts
• Design brochures, signage and printed materials
• Produce project presentations and sales kits
• Retouch photos and 3D renders for marketing
• Edit short videos for social media
• Ensure correct use of CI and brand identity$q$, $q$• Bachelor's in Fine Arts, Design or related
• 2+ years of experience with portfolio
• Proficient in Photoshop, Illustrator, InDesign
• Video editing is an advantage$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_14_th', 'pos_202612_14', 'th', $q$เจ้าหน้าที่ไอที$q$, $q$ภูเก็ต$q$, $q$ขาย การตลาด และไอที$q$, $q$• ติดตั้งและดูแลคอมพิวเตอร์ เครื่องพิมพ์ และอุปกรณ์สำนักงาน
• ดูแลระบบเครือข่าย Wi-Fi และอินเทอร์เน็ตของสำนักงานและไซต์งาน
• บริหารบัญชีผู้ใช้อีเมลและ Google Workspace/M365
• สำรองข้อมูลและดูแลความปลอดภัยทางไซเบอร์
• ให้การสนับสนุนและแก้ปัญหาการใช้งานแก่พนักงาน
• ดูแลทะเบียนทรัพย์สินไอทีและประสานงานผู้ให้บริการ$q$, $q$• ป.ตรี วิทยาการคอมพิวเตอร์ IT หรือที่เกี่ยวข้อง
• ประสบการณ์ 2 ปีขึ้นไป
• มีความรู้ Network, Windows/macOS, Google Workspace/M365
• แก้ปัญหาเฉพาะหน้าได้ดี$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_14_en', 'pos_202612_14', 'en', $q$IT Officer$q$, $q$Phuket$q$, $q$Sales, Marketing & IT$q$, $q$• Install and maintain computers, printers and office equipment
• Manage office and site network, Wi-Fi and internet
• Administer email and Google Workspace/M365 accounts
• Back up data and maintain cybersecurity
• Provide user support and troubleshooting
• Keep IT asset register and liaise with vendors$q$, $q$• Bachelor's in Computer Science, IT or related
• 2+ years of experience
• Network, Windows/macOS, Google Workspace/M365
• Strong troubleshooting$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_15_th', 'pos_202612_15', 'th', $q$โปรแกรมเมอร์$q$, $q$ภูเก็ต$q$, $q$ขาย การตลาด และไอที$q$, $q$• พัฒนาและดูแลเว็บไซต์บริษัทและหน้าโครงการ
• พัฒนาระบบภายใน เช่น ระบบจอง CRM และแดชบอร์ด
• สร้างระบบอัตโนมัติเพื่อลดงานซ้ำซ้อน
• เชื่อมต่อระบบภายนอกผ่าน API
• ดูแลฐานข้อมูลและความปลอดภัยของระบบ
• จัดทำเอกสารระบบและแก้ไขปัญหาการใช้งาน$q$, $q$• ป.ตรี วิทยาการคอมพิวเตอร์ วิศวกรรมคอมพิวเตอร์ หรือที่เกี่ยวข้อง
• ประสบการณ์ 2 ปีขึ้นไป
• เขียน JavaScript/Python/PHP และใช้ SQL ได้
• ใช้เครื่องมือ AI ช่วยพัฒนาได้ จะพิจารณาเป็นพิเศษ$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_15_en', 'pos_202612_15', 'en', $q$Programmer$q$, $q$Phuket$q$, $q$Sales, Marketing & IT$q$, $q$• Develop and maintain company and project websites
• Build internal systems such as booking, CRM and dashboards
• Automate repetitive workflows
• Integrate external systems via API
• Maintain databases and system security
• Document systems and fix user issues$q$, $q$• Bachelor's in Computer Science/Engineering or related
• 2+ years of experience
• JavaScript/Python/PHP and SQL
• AI-assisted development is an advantage$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_16_th', 'pos_202612_16', 'th', $q$เจ้าหน้าที่ฝ่ายทรัพยากรบุคคล$q$, $q$ภูเก็ต$q$, $q$ทรัพยากรบุคคล$q$, $q$• สรรหา คัดกรองใบสมัคร และนัดสัมภาษณ์
• จัดทำสัญญาจ้าง ปฐมนิเทศ และแฟ้มประวัติพนักงาน
• บันทึกเวลาทำงาน วันลา และจัดทำข้อมูลเงินเดือน
• ดำเนินการประกันสังคม ภาษี และสวัสดิการพนักงาน
• ประสานงานฝึกอบรมและประเมินผลการปฏิบัติงาน
• ดูแลระเบียบข้อบังคับและให้คำแนะนำเรื่องกฎหมายแรงงาน$q$, $q$• ป.ตรี การบริหารทรัพยากรมนุษย์ หรือที่เกี่ยวข้อง
• ประสบการณ์ 2 ปีขึ้นไป
• มีความรู้กฎหมายแรงงานและประกันสังคม
• ใช้ Excel และระบบ HR ได้$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_16_en', 'pos_202612_16', 'en', $q$HR Officer$q$, $q$Phuket$q$, $q$Human Resources$q$, $q$• Source candidates, screen applications and schedule interviews
• Prepare contracts, onboarding and personnel files
• Manage time attendance, leave and payroll data
• Handle social security, tax and benefits
• Coordinate training and performance appraisals
• Maintain work rules and advise on labour law$q$, $q$• Bachelor's in HRM or related
• 2+ years of experience
• Knowledge of labour law and social security
• Excel and HR systems$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_17_th', 'pos_202612_17', 'th', $q$ผู้จัดการฝ่ายบัญชีและการเงิน$q$, $q$ภูเก็ต$q$, $q$บัญชี$q$, $q$• ควบคุมงานบัญชีและการเงินให้ถูกต้องตามมาตรฐาน TFRS
• ปิดงบการเงินรายเดือนและรายปี
• จัดทำงบประมาณ ประมาณการกระแสเงินสด และรายงานผู้บริหาร
• ดูแลภาษีอากรและการยื่นแบบทุกประเภท
• ประสานงานผู้สอบบัญชี ธนาคาร และกรมสรรพากร
• วางระบบควบคุมภายในและบริหารทีมบัญชี/การเงิน$q$, $q$• ป.ตรี–ป.โท บัญชี
• ประสบการณ์ 7 ปีขึ้นไป (ระดับบริหาร 3 ปีขึ้นไป)
• มีความรู้ TFRS ภาษีอากร (CPA จะพิจารณาเป็นพิเศษ)
• อสังหาริมทรัพย์/ก่อสร้าง จะพิจารณาเป็นพิเศษ$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_17_en', 'pos_202612_17', 'en', $q$Accounting & Finance Manager$q$, $q$Phuket$q$, $q$Accounting$q$, $q$• Oversee accounting and finance in line with TFRS
• Close monthly and annual financial statements
• Prepare budgets, cash forecasts and management reports
• Manage all taxes and filings
• Liaise with auditors, banks and Revenue Department
• Set internal controls and lead accounting/finance team$q$, $q$• Bachelor's/Master's in Accounting
• 7+ years (3+ in management)
• TFRS and tax knowledge (CPA preferred)
• Real estate/construction experience preferred$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_18_th', 'pos_202612_18', 'th', $q$รองหัวหน้าฝ่ายบัญชี$q$, $q$ภูเก็ต$q$, $q$บัญชี$q$, $q$• ตรวจสอบความถูกต้องของการบันทึกบัญชี
• ตรวจสอบภาษีซื้อ-ขาย และภาษีหัก ณ ที่จ่าย ก่อนยื่น
• กระทบยอดบัญชีธนาคาร ลูกหนี้ และเจ้าหนี้
• ช่วยปิดงบรายเดือน/รายปี และเตรียมเอกสารให้ผู้สอบบัญชี
• จัดทำรายงานต้นทุนโครงการ
• ควบคุมและสอนงานเจ้าหน้าที่บัญชี$q$, $q$• ป.ตรี บัญชี
• ประสบการณ์ 4 ปีขึ้นไป
• มีความรู้ภาษีซื้อ-ขาย ภาษีหัก ณ ที่จ่าย
• ใช้โปรแกรมบัญชี (Express/Formula) และ Excel ได้ดี$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_18_en', 'pos_202612_18', 'en', $q$Assistant Accounting Supervisor$q$, $q$Phuket$q$, $q$Accounting$q$, $q$• Review accuracy of accounting entries
• Check VAT and withholding tax before filing
• Reconcile bank, receivables and payables
• Support monthly/annual closing and audit preparation
• Prepare project cost reports
• Supervise and coach accountants$q$, $q$• Bachelor's in Accounting
• 4+ years of experience
• VAT and withholding tax knowledge
• Accounting software (Express/Formula) and Excel$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_19_th', 'pos_202612_19', 'th', $q$เจ้าหน้าที่บัญชี$q$, $q$ภูเก็ต$q$, $q$บัญชี$q$, $q$• บันทึกบัญชีรายรับ-รายจ่ายประจำวัน
• ตรวจสอบเอกสาร ใบกำกับภาษี และใบเสร็จ
• จัดทำภาษีซื้อ-ขาย และหนังสือรับรองหัก ณ ที่จ่าย
• บันทึกและติดตามบัญชีลูกหนี้/เจ้าหนี้
• จัดเก็บเอกสารทางบัญชีอย่างเป็นระบบ
• ช่วยเตรียมข้อมูลปิดงบ$q$, $q$• ป.ตรี บัญชี
• ประสบการณ์ 1–2 ปี
• ใช้โปรแกรมบัญชีและ Excel ได้
• ละเอียด รอบคอบ$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_19_en', 'pos_202612_19', 'en', $q$Accountant$q$, $q$Phuket$q$, $q$Accounting$q$, $q$• Record daily income and expenses
• Check documents, tax invoices and receipts
• Prepare VAT reports and WHT certificates
• Record and follow up receivables/payables
• File accounting documents systematically
• Assist with closing data$q$, $q$• Bachelor's in Accounting
• 1–2 years of experience
• Accounting software and Excel
• Detail-oriented$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_20_th', 'pos_202612_20', 'th', $q$หัวหน้าฝ่ายการเงิน$q$, $q$ภูเก็ต$q$, $q$การเงิน$q$, $q$• บริหารกระแสเงินสดและวางแผนการจ่ายเงิน
• ควบคุมการรับ-จ่ายเงินและอนุมัติรายการตามอำนาจ
• ดูแลบัญชีธนาคาร สินเชื่อ และหนังสือค้ำประกัน
• จัดทำประมาณการเงินสดรายสัปดาห์/รายเดือน
• ติดตามการรับชำระเงินจากลูกค้า
• ควบคุมดูแลเจ้าหน้าที่การเงิน$q$, $q$• ป.ตรี การเงิน บัญชี หรือที่เกี่ยวข้อง
• ประสบการณ์ 5 ปีขึ้นไป (ระดับหัวหน้า 2 ปีขึ้นไป)
• มีความรู้สินเชื่อและธุรกรรมธนาคาร
• Excel ระดับดีมาก$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_20_en', 'pos_202612_20', 'en', $q$Finance Supervisor$q$, $q$Phuket$q$, $q$Finance$q$, $q$• Manage cash flow and payment planning
• Control receipts/payments and approve within authority
• Manage bank accounts, loans and guarantees
• Prepare weekly/monthly cash forecasts
• Monitor customer collections
• Supervise finance officers$q$, $q$• Bachelor's in Finance, Accounting or related
• 5+ years (2+ supervisory)
• Knowledge of credit facilities and banking
• Advanced Excel$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_21_th', 'pos_202612_21', 'th', $q$เจ้าหน้าที่การเงิน$q$, $q$ภูเก็ต$q$, $q$การเงิน$q$, $q$• ตรวจสอบเอกสารก่อนจ่ายเงิน
• จ่ายเงินผู้ขาย/ผู้รับเหมาผ่านเช็คและโอนเงิน
• รับชำระเงินและออกใบเสร็จรับเงิน
• ติดตามการชำระเงินจากลูกค้า
• จัดทำรายงานเงินสดและยอดเงินฝากประจำวัน
• ดูแลเงินสดย่อย$q$, $q$• ป.ตรี การเงิน บัญชี หรือที่เกี่ยวข้อง
• ประสบการณ์ 1 ปีขึ้นไป
• ใช้ Excel และ Internet Banking ได้
• ซื่อสัตย์ ละเอียด$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_21_en', 'pos_202612_21', 'en', $q$Finance Officer$q$, $q$Phuket$q$, $q$Finance$q$, $q$• Verify documents before payment
• Pay suppliers/contractors by cheque or transfer
• Receive payments and issue receipts
• Follow up customer payments
• Prepare daily cash and bank balance reports
• Manage petty cash$q$, $q$• Bachelor's in Finance, Accounting or related
• 1+ year of experience
• Excel and internet banking
• Honest and detail-oriented$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_22_th', 'pos_202612_22', 'th', $q$ผู้จัดการฝ่ายจัดซื้อและจัดจ้าง$q$, $q$ภูเก็ต$q$, $q$จัดซื้อจัดจ้าง$q$, $q$• กำหนดนโยบายและขั้นตอนการจัดซื้อจัดจ้าง
• คัดเลือก ประเมิน และขึ้นทะเบียนผู้ขาย/ผู้รับเหมา
• เจรจาต่อรองราคาและเงื่อนไขสัญญา
• อนุมัติใบสั่งซื้อและสัญญาจ้างตามอำนาจ
• ควบคุมต้นทุนให้อยู่ในงบประมาณโครงการ
• บริหารทีมจัดซื้อ จัดจ้าง และรายงานผู้บริหาร$q$, $q$• ป.ตรี วิศวกรรม บริหารธุรกิจ หรือที่เกี่ยวข้อง
• ประสบการณ์ 7 ปีขึ้นไป (ระดับบริหาร 3 ปีขึ้นไป)
• มีความรู้วัสดุก่อสร้างและสัญญาจ้างเหมา
• ทักษะการเจรจาต่อรองดีเยี่ยม$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_22_en', 'pos_202612_22', 'en', $q$Procurement Manager$q$, $q$Phuket$q$, $q$Procurement$q$, $q$• Set procurement policy and procedures
• Select, evaluate and register suppliers/contractors
• Negotiate prices and contract terms
• Approve POs and contracts within authority
• Keep costs within project budgets
• Lead procurement team and report to management$q$, $q$• Bachelor's in Engineering, Business or related
• 7+ years (3+ in management)
• Knowledge of construction materials and contracts
• Excellent negotiation skills$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_23_th', 'pos_202612_23', 'th', $q$เจ้าหน้าที่จัดซื้อ$q$, $q$ภูเก็ต$q$, $q$จัดซื้อจัดจ้าง$q$, $q$• รับใบขอซื้อและตรวจสอบรายละเอียดสินค้า
• ขอใบเสนอราคาและเปรียบเทียบอย่างน้อย 3 ราย
• ออกใบสั่งซื้อและติดตามการส่งมอบ
• ประสานงานสโตร์และหน้างานเรื่องการรับสินค้า
• ตรวจสอบเอกสารเพื่อส่งเบิกจ่าย
• ดูแลฐานข้อมูลผู้ขายและราคา$q$, $q$• ป.ตรี ทุกสาขา
• ประสบการณ์จัดซื้อ 1–2 ปี (วัสดุก่อสร้าง จะพิจารณาเป็นพิเศษ)
• ใช้ Excel ได้ดี
• เจรจาต่อรองได้$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_23_en', 'pos_202612_23', 'en', $q$Purchasing Officer$q$, $q$Phuket$q$, $q$Procurement$q$, $q$• Receive purchase requests and verify specs
• Obtain and compare at least 3 quotations
• Issue POs and track deliveries
• Coordinate goods receipt with store and site
• Check documents for payment
• Maintain supplier and price database$q$, $q$• Bachelor's in any field
• 1–2 years in purchasing (construction materials preferred)
• Strong Excel
• Negotiation skills$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_24_th', 'pos_202612_24', 'th', $q$เจ้าหน้าที่จัดจ้าง$q$, $q$ภูเก็ต$q$, $q$จัดซื้อจัดจ้าง$q$, $q$• จัดหาและเชิญผู้รับเหมาเสนอราคา
• เปรียบเทียบราคาและ BOQ ของผู้รับเหมา
• จัดทำสัญญาจ้างเหมาและเอกสารประกอบ
• ติดตามงวดงานและตรวจสอบเอกสารเบิกจ่าย
• ประสานงานกับวิศวกรเรื่องการตรวจรับงาน
• ดูแลทะเบียนสัญญาและหลักประกันสัญญา$q$, $q$• ป.ตรี ทุกสาขา (วิศวกรรม/บริหารธุรกิจ จะพิจารณาเป็นพิเศษ)
• ประสบการณ์ 1–2 ปี
• อ่าน BOQ และสัญญาจ้างได้
• ใช้ Excel ได้ดี$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_24_en', 'pos_202612_24', 'en', $q$Contracting Officer$q$, $q$Phuket$q$, $q$Procurement$q$, $q$• Source and invite contractors to bid
• Compare contractor prices and BOQs
• Prepare contracts and supporting documents
• Track milestones and verify payment claims
• Coordinate work acceptance with engineers
• Maintain contract and bond register$q$, $q$• Bachelor's in any field (Engineering/Business preferred)
• 1–2 years of experience
• Able to read BOQ and contracts
• Strong Excel$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_25_th', 'pos_202612_25', 'th', $q$ผู้จัดการฝ่ายสโตร์$q$, $q$ภูเก็ต$q$, $q$สโตร์$q$, $q$• วางระบบการรับ-จ่าย และจัดเก็บวัสดุทุกโครงการ
• ควบคุมสต็อกให้เพียงพอและไม่เกินความจำเป็น
• จัดตรวจนับสต็อกและกระทบยอดกับบัญชี
• ป้องกันการสูญหายและวัสดุเสื่อมสภาพ
• ประสานงานจัดซื้อและหน้างานเรื่องความต้องการวัสดุ
• บริหารทีมสโตร์และรายงานผู้บริหาร$q$, $q$• ป.ตรี โลจิสติกส์ บริหารธุรกิจ หรือที่เกี่ยวข้อง
• ประสบการณ์ 5 ปีขึ้นไป (ระดับหัวหน้า 2 ปีขึ้นไป)
• มีความรู้วัสดุก่อสร้างและระบบคลังสินค้า
• Excel/ระบบสต็อก ระดับดี$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_25_en', 'pos_202612_25', 'en', $q$Store Manager$q$, $q$Phuket$q$, $q$Store$q$, $q$• Set up material receipt, issue and storage systems
• Keep stock adequate but not excessive
• Run stock counts and reconcile with accounts
• Prevent losses and deterioration
• Coordinate material needs with procurement and site
• Lead store team and report to management$q$, $q$• Bachelor's in Logistics, Business or related
• 5+ years (2+ supervisory)
• Knowledge of construction materials and warehousing
• Good Excel/inventory systems$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_26_th', 'pos_202612_26', 'th', $q$เจ้าหน้าที่สโตร์$q$, $q$ภูเก็ต$q$, $q$สโตร์$q$, $q$• ตรวจรับวัสดุให้ตรงตามใบสั่งซื้อ
• จ่ายวัสดุตามใบเบิกที่ได้รับอนุมัติ
• บันทึกการรับ-จ่ายในระบบสต็อก
• จัดเก็บวัสดุให้เป็นระเบียบและปลอดภัย
• ตรวจนับสต็อกประจำเดือน
• แจ้งวัสดุใกล้หมดเพื่อสั่งซื้อ$q$, $q$• ม.6/ปวช. ขึ้นไป
• ประสบการณ์ 1 ปีขึ้นไป (มีจะพิจารณาเป็นพิเศษ)
• ใช้ Excel พื้นฐานได้
• ขับรถยนต์/ยกของได้ จะพิจารณาเป็นพิเศษ$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_26_en', 'pos_202612_26', 'en', $q$Store Officer$q$, $q$Phuket$q$, $q$Store$q$, $q$• Receive materials against POs
• Issue materials against approved requisitions
• Record receipts/issues in stock system
• Store materials neatly and safely
• Conduct monthly stock counts
• Report low stock for reordering$q$, $q$• High school/vocational certificate or above
• 1+ year of experience (preferred)
• Basic Excel
• Driving/lifting ability is an advantage$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_27_th', 'pos_202612_27', 'th', $q$ที่ปรึกษากฎหมาย$q$, $q$ภูเก็ต$q$, $q$กฎหมาย$q$, $q$• ให้คำปรึกษากฎหมายด้านอสังหาริมทรัพย์ บริษัท และสัญญา
• ร่างและตรวจสอบสัญญาซื้อขาย เช่า และร่วมทุน
• ดูแลโครงสร้างการถือครองของลูกค้าต่างชาติให้ถูกต้องตามกฎหมาย
• ดูแลคดีความ ข้อพิพาท และประสานงานทนายภายนอก
• ติดตามการเปลี่ยนแปลงกฎหมายที่เกี่ยวข้อง
• ให้คำแนะนำผู้บริหารเรื่องความเสี่ยงทางกฎหมาย$q$, $q$• ป.ตรี นิติศาสตร์ (เนติบัณฑิต/ใบอนุญาตว่าความ จะพิจารณาเป็นพิเศษ)
• ประสบการณ์ 5 ปีขึ้นไป
• เชี่ยวชาญกฎหมายที่ดิน อสังหาฯ และนักลงทุนต่างชาติ
• ร่างสัญญาภาษาอังกฤษได้$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_27_en', 'pos_202612_27', 'en', $q$Legal Counsel$q$, $q$Phuket$q$, $q$Legal$q$, $q$• Advise on real estate, corporate and contract law
• Draft and review sale, lease and JV agreements
• Ensure lawful ownership structures for foreign clients
• Handle litigation/disputes and external lawyers
• Monitor relevant legal changes
• Advise management on legal risks$q$, $q$• LL.B. (Barrister/lawyer licence preferred)
• 5+ years of experience
• Expertise in land, real estate and foreign investor law
• Able to draft contracts in English$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_28_th', 'pos_202612_28', 'th', $q$นิติกร$q$, $q$ภูเก็ต$q$, $q$กฎหมาย$q$, $q$• ร่างและตรวจสอบสัญญาและเอกสารนิติกรรม
• เตรียมเอกสารจดทะเบียนโอน จำนอง และเช่า
• ประสานงานกรมที่ดิน สำนักงานเขต และหน่วยงานราชการ
• ดูแลใบอนุญาตและทะเบียนบริษัทให้เป็นปัจจุบัน
• จัดเก็บเอกสารสิทธิ์และสัญญา
• สนับสนุนงานคดีความตามที่ได้รับมอบหมาย$q$, $q$• ป.ตรี นิติศาสตร์
• ประสบการณ์ 2 ปีขึ้นไป
• มีความรู้งานนิติกรรมที่ดินและอาคารชุด
• ภาษาอังกฤษพอใช้$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_28_en', 'pos_202612_28', 'en', $q$Legal Officer$q$, $q$Phuket$q$, $q$Legal$q$, $q$• Draft and review contracts and legal documents
• Prepare transfer, mortgage and lease registrations
• Liaise with Land Office and government agencies
• Keep licences and company registrations current
• File title deeds and contracts
• Support litigation as assigned$q$, $q$• LL.B.
• 2+ years of experience
• Knowledge of land and condominium transactions
• Fair English$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_29_th', 'pos_202612_29', 'th', $q$ผู้จัดการนิติบุคคล$q$, $q$ภูเก็ต$q$, $q$นิติบุคคลหมู่บ้าน$q$, $q$• บริหารนิติบุคคลหมู่บ้านตามกฎหมายและข้อบังคับ
• จัดทำงบประมาณ เรียกเก็บ และติดตามค่าส่วนกลาง
• จัดประชุมใหญ่และประชุมคณะกรรมการ
• ดูแลการซ่อมบำรุงพื้นที่ส่วนกลางและผู้รับเหมา
• รับเรื่องร้องเรียนและดูแลความพึงพอใจของลูกบ้าน
• ควบคุมทีมช่าง แม่บ้าน รปภ. และจัดทำรายงานการเงิน$q$, $q$• ป.ตรี ทุกสาขา
• ประสบการณ์บริหารนิติบุคคล 3 ปีขึ้นไป
• มีความรู้ พ.ร.บ.การจัดสรรที่ดิน/อาคารชุด
• ภาษาอังกฤษดี (ลูกบ้านต่างชาติ)$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_29_en', 'pos_202612_29', 'en', $q$Juristic Manager$q$, $q$Phuket$q$, $q$Juristic$q$, $q$• Manage the juristic person per law and bylaws
• Budget, collect and follow up common fees
• Hold general and committee meetings
• Oversee common-area maintenance and contractors
• Handle complaints and resident satisfaction
• Supervise maintenance, housekeeping and security teams and prepare financial reports$q$, $q$• Bachelor's in any field
• 3+ years in property/juristic management
• Knowledge of Land Allocation/Condominium Acts
• Good English (international residents)$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_30_th', 'pos_202612_30', 'th', $q$ช่างสระว่ายน้ำ$q$, $q$ภูเก็ต$q$, $q$นิติบุคคลหมู่บ้าน$q$, $q$• ทำความสะอาดสระ ดูดตะกอน และเก็บใบไม้
• ตรวจวัดค่า pH และคลอรีน และปรับสมดุลน้ำ
• ล้างระบบกรอง (Backwash) ตามรอบ
• ตรวจสอบและซ่อมบำรุงปั๊ม ไฟสระ และอุปกรณ์
• จัดเก็บสารเคมีอย่างปลอดภัย
• บันทึกผลการดูแลสระประจำวัน$q$, $q$• ม.3/ปวช. ขึ้นไป
• ประสบการณ์ดูแลสระ 1 ปีขึ้นไป
• มีความรู้สารเคมีและระบบกรองน้ำ
• ทำงานกลางแจ้งได้$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_30_en', 'pos_202612_30', 'en', $q$Pool Technician$q$, $q$Phuket$q$, $q$Juristic$q$, $q$• Clean pools, vacuum and skim debris
• Test pH/chlorine and balance water
• Backwash filters on schedule
• Inspect and repair pumps, lights and equipment
• Store chemicals safely
• Keep daily pool maintenance log$q$, $q$• Lower secondary/vocational or above
• 1+ year of pool maintenance
• Knowledge of chemicals and filtration
• Able to work outdoors$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_31_th', 'pos_202612_31', 'th', $q$เลขานุการผู้บริหาร$q$, $q$ภูเก็ต$q$, $q$เลขานุการ$q$, $q$• บริหารตารางนัดหมาย การเดินทาง และการประชุมของผู้บริหาร
• จดและจัดทำรายงานการประชุม และติดตามงานที่ได้รับมอบหมาย
• ร่างหนังสือ อีเมล และเอกสารภาษาไทย/อังกฤษ
• กลั่นกรองเอกสารและเรื่องเสนอผู้บริหาร
• ประสานงานกับทุกฝ่าย คู่ค้า และแขกของผู้บริหาร
• จัดเก็บเอกสารและรักษาความลับของบริษัท$q$, $q$• ป.ตรี ทุกสาขา
• ประสบการณ์เลขานุการ 2 ปีขึ้นไป
• ภาษาอังกฤษดีมาก ทั้งพูดและเขียน
• ใช้ MS Office/Google Workspace และเครื่องมือ AI ได้ดี รักษาความลับได้$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_31_en', 'pos_202612_31', 'en', $q$Executive Secretary$q$, $q$Phuket$q$, $q$Secretariat$q$, $q$• Manage executives' calendars, travel and meetings
• Take minutes and follow up action items
• Draft Thai/English letters, emails and documents
• Screen documents and matters for executives
• Coordinate with departments, partners and guests
• File documents and maintain confidentiality$q$, $q$• Bachelor's in any field
• 2+ years as secretary
• Excellent spoken and written English
• MS Office/Google Workspace, AI tools; discreet$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_32_th', 'pos_202612_32', 'th', $q$บาริสต้า$q$, $q$ภูเก็ต$q$, $q$บาร์$q$, $q$• ชงกาแฟและเครื่องดื่มตามสูตรมาตรฐาน
• ต้อนรับและให้บริการลูกค้า/แขกของบริษัท
• ดูแลความสะอาดเครื่องชงและพื้นที่บาร์
• ตรวจสอบและเบิกวัตถุดิบ
• ดูแลมาตรฐานความสะอาดและสุขอนามัยอาหาร
• บันทึกยอดขายและรายงานประจำวัน$q$, $q$• ม.6/ปวช. ขึ้นไป
• ประสบการณ์ 1 ปีขึ้นไป
• ภาษาอังกฤษสื่อสารได้
• มีใจรักบริการ บุคลิกดี$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_32_en', 'pos_202612_32', 'en', $q$Barista$q$, $q$Phuket$q$, $q$Bar$q$, $q$• Prepare coffee and drinks to standard recipes
• Welcome and serve customers/company guests
• Clean machines and bar area
• Check and requisition ingredients
• Maintain food hygiene standards
• Record sales and daily reports$q$, $q$• High school/vocational or above
• 1+ year of experience
• Communicative English
• Service-minded, presentable$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_33_th', 'pos_202612_33', 'th', $q$แม่บ้าน$q$, $q$ภูเก็ต$q$, $q$แม่บ้านและคนสวน$q$, $q$• ทำความสะอาดสำนักงาน ห้องประชุม และห้องน้ำ
• ทำความสะอาดวิลล่าตัวอย่างและวิลล่าก่อนส่งมอบ
• ดูแลพื้นที่ส่วนกลางให้สะอาดเรียบร้อย
• จัดเตรียมเครื่องดื่มและห้องประชุมสำหรับแขก
• เบิกและดูแลอุปกรณ์/น้ำยาทำความสะอาด
• แจ้งซ่อมเมื่อพบความเสียหาย$q$, $q$• ไม่จำกัดวุฒิการศึกษา
• มีประสบการณ์งานแม่บ้าน/โรงแรม จะพิจารณาเป็นพิเศษ
• ขยัน ซื่อสัตย์ รับผิดชอบ
• ทำงานเป็นกะได้$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_33_en', 'pos_202612_33', 'en', $q$Housekeeper$q$, $q$Phuket$q$, $q$Housekeeping & Gardening$q$, $q$• Clean offices, meeting rooms and restrooms
• Clean show villas and villas before handover
• Keep common areas clean and tidy
• Prepare refreshments and rooms for guests
• Requisition and look after cleaning supplies
• Report damage for repair$q$, $q$• No education requirement
• Housekeeping/hotel experience preferred
• Hard-working, honest, responsible
• Able to work shifts$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_34_th', 'pos_202612_34', 'th', $q$คนสวน$q$, $q$ภูเก็ต$q$, $q$แม่บ้านและคนสวน$q$, $q$• ตัดหญ้า ตัดแต่งต้นไม้ และพุ่มไม้
• รดน้ำและดูแลระบบสปริงเกอร์
• ใส่ปุ๋ย กำจัดวัชพืช และศัตรูพืช
• ปลูกและเปลี่ยนต้นไม้ตามแผนภูมิทัศน์
• เก็บกวาดใบไม้และพื้นที่ภายนอก
• ดูแลรักษาเครื่องมือทำสวน$q$, $q$• ไม่จำกัดวุฒิการศึกษา
• ประสบการณ์ดูแลสวน 1 ปีขึ้นไป (มีจะพิจารณาเป็นพิเศษ)
• ใช้เครื่องตัดหญ้าและอุปกรณ์สวนได้
• สุขภาพแข็งแรง$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_34_en', 'pos_202612_34', 'en', $q$Gardener$q$, $q$Phuket$q$, $q$Housekeeping & Gardening$q$, $q$• Mow lawns and trim trees/shrubs
• Water plants and maintain sprinklers
• Fertilise and control weeds/pests
• Plant and replace per landscape plan
• Sweep leaves and outdoor areas
• Maintain gardening tools$q$, $q$• No education requirement
• 1+ year of gardening (preferred)
• Able to use mowers and garden tools
• Physically fit$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_35_th', 'pos_202612_35', 'th', $q$เจ้าหน้าที่รักษาความปลอดภัย$q$, $q$ภูเก็ต$q$, $q$รักษาความปลอดภัย$q$, $q$• ควบคุมการเข้า-ออกของบุคคลและยานพาหนะ
• ตรวจตราพื้นที่ตามรอบเวลาที่กำหนด
• ตรวจสอบกล้อง CCTV และระบบแจ้งเหตุ
• บันทึกเหตุการณ์และส่งมอบงานระหว่างกะ
• ระงับเหตุเบื้องต้นและแจ้งผู้เกี่ยวข้อง
• ให้บริการและอำนวยความสะดวกแก่ลูกบ้านและแขก$q$, $q$• ม.3 ขึ้นไป
• มีใบอนุญาต รปภ. (ตาม พ.ร.บ.ธุรกิจรักษาความปลอดภัย)
• ประสบการณ์ 1 ปีขึ้นไป
• ทำงานเป็นกะได้ ภาษาอังกฤษพื้นฐาน$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pos_202612_35_en', 'pos_202612_35', 'en', $q$Security Guard$q$, $q$Phuket$q$, $q$Security$q$, $q$• Control entry/exit of people and vehicles
• Patrol areas on schedule
• Monitor CCTV and alarm systems
• Log incidents and hand over between shifts
• Respond to incidents and notify relevant parties
• Assist residents and guests$q$, $q$• Lower secondary or above
• Licensed security guard (Security Business Act)
• 1+ year of experience
• Able to work shifts; basic English$q$, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
ON CONFLICT ("id") DO NOTHING;
