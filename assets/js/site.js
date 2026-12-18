document.getElementById('topPhone').textContent=SITE_CONFIG.phoneDisplay;document.getElementById('topPhone').href='tel:+2034049232';
document.getElementById('phoneVal').textContent=SITE_CONFIG.phoneDisplay;document.getElementById('footPhone').textContent=SITE_CONFIG.phoneDisplay;
document.getElementById('topEmail').textContent=SITE_CONFIG.email;document.getElementById('topEmail').href='mailto:'+SITE_CONFIG.email;
document.getElementById('emailVal').textContent=SITE_CONFIG.email;document.getElementById('footEmail').textContent=SITE_CONFIG.email;
document.getElementById('waFloat').href='https://wa.me/'+SITE_CONFIG.whatsapp;
document.querySelector('.foot-bottom').textContent=SITE_CONFIG.copyright;

const GATEWAYS=[['Alexandria & Dekheila','الإسكندرية والدخيلة','Med FCL · LCL','حاويات وتجميع المتوسط'],['Sokhna & Port Said','السخنة وبورسعيد','Asia & Suez Hub','بوابة آسيا والسويس'],['Damietta Port','ميناء دمياط','Reefers & Exports','المبرد والصادرات'],['Cairo Airport (CAI)','مطار القاهرة الجوي','Express Air','الشحن الجوي السريع'],['Safaga & Nuweiba','سفاجا ونويبع','GCC & Saudi Road','بري الخليج والسعودية']];
const KPIS=[['&lt; <span class="count-num" data-target="2">2</span> <em>Hrs</em>','QUOTE TURNAROUND','سرعة التسعير','Carrier quotes with THC & clearance upfront.','مقارنة سريعة للخطوط بمصاريف الميناء مقدماً.'],['<span class="count-num" data-target="48">48</span> <em>Hrs</em>','PRE-LOADING ACID AUDIT','تدقيق قبل الشحن','Full check of BL, HS codes & CargoX pre-sailing.','مراجعة البوليصة والبنود وCargoX قبل الإبحار.'],['14–<span class="count-num" data-target="21">21</span> <em>Days</em>','FREE-DAY NEGOTIATION','أيام السماح','Extended demurrage & detention free days on FCL.','التفاوض على فترات سماح أطول لتفادي الغرامات.'],['≈<span class="count-num" data-target="6000">6,000</span> <em>Ops</em>','ESTIMATED OPERATIONS SINCE 2016','عمليات لوجستية تقديرية منذ 2016','Approximate total based on an average of around 600 operations per year; includes inland transport.','تقدير مبني على متوسط نحو 600 عملية سنويًا منذ 2016، ويشمل النقل الداخلي ضمن الإجمالي.']];
const PAINS=[['PROBLEM 01','مشكلة 01','Port Demurrage & Detention','غرامات الأرضيات واحتجاز الحاويات','Short 7-day free periods turn imports into USD penalties.','أيام السماح القليلة وتأخر الورق بيسببوا غرامات يومية.','OUR FIX','حلنا','Pre-Arrival Filing + 14–21 Free Days','تجهيز مسبق + 14–21 يوم سماح','We negotiate extended free days and file Nafeza early.','نتفاوض على سماح أطول ونجهز نافذة قبل وصول المركب.'],['PROBLEM 02','مشكلة 02','ACID Rejections & HS Disputes','رفض الـ ACID وأخطاء البند','Missing ACID or CargoX errors can freeze cargo at port.','خطأ في CargoX أو شرط رقابي ممكن يوقف شحنتك أسابيع.','OUR FIX','حلنا','48h Pre-Loading Audit','مراجعة قبل قفل الحاوية','We verify BL draft, invoice, ACID & permits upfront.','نراجع البوليصة والفاتورة والـ ACID قبل الشحن بـ 48 ساعة.'],['PROBLEM 03','مشكلة 03','Cheap CIF Hidden Arrival Fees','مصيدة CIF ومصاريف الميناء','Low supplier CIF often hides high destination THC & D/O fees.','عروض CIF الرخيصة بتخفي مصاريف تداول عالية عند الوصول.','OUR FIX','حلنا','FOB Control & Clear Landed Cost','تحكم FOB وتكلفة واضحة','One transparent sheet covering freight, THC & clearance.','عرض شامل للنولون ومصاريف الميناء والتخليص والنقل.'],['PROBLEM 04','مشكلة 04','Fragmented Brokers & Zero Updates','تشتت الوسطاء وغياب المتابعة','Forwarder, broker, and trucker blaming each other stalls lines.','رمي اللوم بين المخلص والنقل بيعطل خط إنتاجك.','OUR FIX','حلنا','One Accountable Team','فريق واحد مسؤول','One coordinator owns pickup to warehouse delivery.','منسق واحد مسؤول بتحديثات يومية حتى باب مخزنك.']];
const SERVICES=[
  {id:'Sea Freight',en:'Sea Freight',ar:'الشحن البحري',sub:'FCL · LCL · Reefer',icon:'<path d="M2 20c2 1 4 1 6 0s4-1 6 0 4 1 6 0"/><path d="M4 17l-1-5 9-3 9 3-1 5"/><path d="M12 9V4l5 2-5 2"/>',descEn:'Ocean FCL, weekly LCL, and reefer options to available ports through our agent network; confirm each route before booking.',descAr:'شحن بحري FCL وتجميع أسبوعي LCL ومبرد إلى الموانئ المتاحة عبر شبكة وكلاء، مع تأكيد كل مسار قبل الحجز.',tagsEn:['20ft / 40ft / 40HC','Global Agent Network','14–21 Free Days'],tagsAr:['حاويات 20/40','شبكة وكلاء دولية','14–21 يوم سماح'],idealEn:'Imports, raw materials & global exports',idealAr:'الواردات والخامات والصادرات العالمية',docsEn:'B/L, Invoice, Packing List, ACID',docsAr:'البوليصة، الفاتورة، العبوة، ACID',group:'ocean'},
  {id:'Air Freight',en:'Air Freight',ar:'الشحن الجوي',sub:'Express · Consolidated',icon:'<path d="M22 16.9L13.5 12V4.5a1.5 1.5 0 0 0-3 0V12L2 16.9V19l8.5-2.5V21l-2.5 1.5V24l4-1 4 1v-1.5L13.5 21v-4.5L22 19z"/>',descEn:'Priority air uplift from global airports to Cairo (CAI) with fast tarmac release.',descAr:'حجز جوي سريع من مطارات العالم لمطار القاهرة مع سرعة الإفراج.',tagsEn:['Priority Uplift','Airport Clearance','Express'],tagsAr:['أولوية حجز','تخليص مطار','سريع'],idealEn:'Urgent cargo, spare parts & pharma',idealAr:'الشحنات العاجلة وقطع الغيار والأدوية',docsEn:'AWB, Invoice, Origin Certificate',docsAr:'بوليصة AWB، فاتورة، شهادة منشأ',group:'special'},
  {id:'Land Freight',en:'Land Freight',ar:'الشحن البري',sub:'FTL · LTL · GCC',icon:'<rect x="1" y="4" width="15" height="12" rx="1"/><path d="M16 8h4l3 4v4h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',descEn:'Port container haulage and cross-border trucking across Egypt, KSA & GCC.',descAr:'سحب حاويات من الموانئ ونقل بري دولي لمصر والسعودية والخليج.',tagsEn:['Port Haulage','FTL & LTL','GCC Routes'],tagsAr:['سحب حاويات','نقل كامل وجزئي','خطوط الخليج'],idealEn:'Factory deliveries & GCC trade',idealAr:'المصانع والتجارة الإقليمية',docsEn:'Waybill / CMR, Gate Pass',docsAr:'بوليصة بري، إذن تحميل',group:'logistics'},
  {id:'Customs Clearance',en:'Customs Clearance',ar:'التخليص الجمركي',sub:'Nafeza · ACID · HS',icon:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/>',descEn:'Nafeza filing, 48h ACID audit, HS review, and GOEIC/NFSA coordination.',descAr:'تخليص نافذة ومراجعة ACID قبل الشحن بـ 48 ساعة وموافقات الرقابة.',tagsEn:['ACID Audit','HS Review','Fast Gate-Out'],tagsAr:['مراجعة ACID','تدقيق البند','إفراج سريع'],idealEn:'Zero-hold port clearance',idealAr:'إفراج سريع بدون غرامات',docsEn:'Nafeza, ACID, Permits',docsAr:'نافذة، ACID، موافقات',group:'logistics'},
  {id:'Shipping Agencies & Vessel Husbandry',en:'Shipping Agencies & Vessel Husbandry',ar:'التوكيلات الملاحية ورعاية السفن (Shipping Agencies)',sub:'Port Calls · Husbandry · 24/7',subAr:'زيارات الموانئ · رعاية السفن · 24/7',icon:'<path d="M12 22V8"/><circle cx="12" cy="5" r="3"/><path d="M5 12H2l3 6h14l3-6h-3"/><path d="M5 12a7 7 0 0 0 14 0"/>',descEn:'24/7 Egyptian port call coordination for ship owners, charterers, and offshore marine operators—from arrival notice to final sailing.',descAr:'دعم متكامل لرسو السفن في الموانئ المصرية لمُلاك ومشغلي السفن ومشاريع الإنشاءات البحرية — من إخطار الوصول حتى المغادرة.',tagsEn:['Service #09','Established 2016','Six Egyptian Ports','24/7 Port Call Desk'],tagsAr:['الخدمة رقم 09','تأسست 2016','6 موانئ مصرية','مكتب زيارات 24/7'],idealEn:'Ship owners, charterers & offshore marine operators',idealAr:'ملاك السفن والمستأجرون ومشغلو الأعمال البحرية',docsEn:'Vessel Particulars / Q88, ETA & Port, Crew List, Cargo Manifest, PDA Request',docsAr:'بيانات السفينة / Q88، موعد الوصول والميناء، قائمة الطاقم، بيان البضائع، طلب PDA',group:'logistics',searchEn:'PDA FDA pilotage towage Statement of Facts SOF cash to master ship spares bunkers lubricants provisions fresh water berth crew port call Alexandria El Dekheila Damietta Port Said Ain Sokhna Suez',searchAr:'PDA FDA إرشاد قطر رعاية السفن حساب مصروفات الميناء الطاقم تموين السفن الإسكندرية الدخيلة دمياط بورسعيد العين السخنة السويس'},
  {id:'Warehousing',en:'Warehousing',ar:'التخزين و3PL',sub:'Storage · Fulfillment',icon:'<path d="M3 10L12 3l9 7v11H3V10z"/><rect x="8" y="14" width="8" height="7"/>',descEn:'Commercial & bonded storage, palletizing, inventory control & B2B distribution.',descAr:'تخزين آمن وتجهيز باليتات وإدارة مخزون وتوزيع للشركات.',tagsEn:['Inventory','Palletizing','Cross-Dock'],tagsAr:['إدارة مخزون','باليتات','توزيع'],idealEn:'Distributors & stock buffers',idealAr:'الموزعون والمخزون',docsEn:'Warehouse Receipt, Dispatch',docsAr:'إيصال مخزني، أمر صرف',group:'logistics'},
  {id:'Door to Door',en:'Door to Door',ar:'من الباب للباب',sub:'Full DDP / DAP',icon:'<path d="M3 12h18"/><path d="M16 6l6 6-6 6"/><rect x="2" y="5" width="6" height="14" rx="1"/>',descEn:'Single-invoice turnkey execution from any global factory to your warehouse.',descAr:'تنفيذ متكامل بفاتورة واحدة من مصنع المورد لأي دولة حتى مخزنك.',tagsEn:['Single Invoice','DDP / DAP','Turnkey'],tagsAr:['فاتورة واحدة','DDP/DAP','شامل'],idealEn:'Hassle-free importing',idealAr:'استيراد متكامل',docsEn:'Pickup Note, Invoice, D/O',docsAr:'إذن استلام، فاتورة',group:'logistics'},
  {id:'Project Cargo',en:'Project Cargo',ar:'شحن المشروعات',sub:'Heavy Lift · OOG',icon:'<path d="M4 21h16"/><path d="M7 21V5h6l5 4v12"/><rect x="9" y="12" width="4" height="5"/>',descEn:'Flat-rack, open-top, breakbulk & low-bed transport for heavy machinery.',descAr:'نقل المعدات الثقيلة والأحجام الخاصة عبر Flat-Rack وOpen-Top.',tagsEn:['OOG & Breakbulk','Route Surveys','Rigging'],tagsAr:['أبعاد خاصة','معاينة مسار','أوناش'],idealEn:'Factories, energy & EPC',idealAr:'المصانع والطاقة',docsEn:'Drawings, Weight Sheet, Permits',docsAr:'رسومات، أوزان، تصاريح',group:'special'},
  {id:'International Logistics',en:'International Logistics',ar:'اللوجستيات والتأمين',sub:'Supply Chain · Insurance',icon:'<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',descEn:'Multi-origin shipment coordination and cargo insurance options, confirmed for each route.',descAr:'تنسيق الشحن من عدة دول وخيارات تأمين على البضائع، حسب توافرها لكل مسار.',tagsEn:['Insurance Options','Multi-Vendor','Advisory'],tagsAr:['خيارات تأمين','تجميع متعدد','استشارات'],idealEn:'Global sourcing teams',idealAr:'المشتريات الدولية',docsEn:'Insurance Policy, Contract',docsAr:'بوليصة تأمين، عقود',group:'ocean'}
];
const SERVICE_IMAGES={
  'Sea Freight':'./assets/services/sea-freight.webp',
  'Air Freight':'./assets/services/air-cargo.webp',
  'Land Freight':'./assets/services/land-freight.webp',
  'Customs Clearance':'./assets/services/port-operations.webp',
  'Warehousing':'./assets/services/warehouse.webp',
  'Door to Door':'./assets/services/land-freight.webp',
  'Project Cargo':'./assets/services/project-cargo.webp',
  'International Logistics':'./assets/services/sea-freight.webp',
  'Shipping Agencies & Vessel Husbandry':'./assets/services/sea-freight.webp'
};
const SERVICE_DETAILS={
  'Sea Freight':{
    cargoEn:['Retail cartons','Industrial raw materials','Refrigerated produce','Consumer appliances','Palletized FMCG','Export commodities'],cargoAr:['كراتين تجارة التجزئة','خامات صناعية','منتجات زراعية مبردة','أجهزة منزلية','سلع استهلاكية على طبالي','سلع تصديرية'],
    handleEn:['FCL, LCL and reefer options','Container selection and loading plan','Origin booking and agent coordination','ACID and shipping-document checks','Port handling and free-day planning','Arrival, clearance and inland handoff'],handleAr:['خيارات FCL وLCL والحاويات المبردة','اختيار الحاوية وخطة التحميل','الحجز من بلد المنشأ والتنسيق مع الوكيل','مراجعة ACID ومستندات الشحن','مناولة الميناء وتخطيط أيام السماح','الوصول والتخليص وتسليم النقل الداخلي'],
    stepsEn:['Share cargo, origin, destination and Incoterm','Compare routing, equipment and cost options','Confirm booking, documents and loading readiness','Track sailing and prepare Egyptian pre-arrival filings','Coordinate release, delivery and proof of handover'],stepsAr:['إرسال بيانات البضاعة والمنشأ والوجهة وشروط التسليم','مقارنة المسارات والحاويات والتكلفة','تأكيد الحجز والمستندات وجاهزية التحميل','متابعة الإبحار وتجهيز إجراءات الوصول المصرية','تنسيق الإفراج والتسليم وإثبات الاستلام'],
    faqEn:[['When should I choose FCL over LCL?','Compare total landed cost and cargo volume; a quote confirms current route charges.'],['Can you arrange reefer containers?','Reefer equipment is coordinated subject to route, commodity and equipment availability.'],['What is needed before loading?','Approved invoice, packing list, shipment data and applicable ACID details are checked before loading.']],faqAr:[['متى أختار FCL بدل LCL؟','قارن التكلفة النهائية وحجم الشحنة؛ ويؤكد العرض رسوم المسار الحالية.'],['هل يمكن ترتيب حاويات مبردة؟','يتم التنسيق حسب المسار والبضاعة وتوافر المعدات المبردة.'],['ما المطلوب قبل التحميل؟','تتم مراجعة الفاتورة وقائمة التعبئة وبيانات الشحنة وبيانات ACID المطلوبة قبل التحميل.']],
    related:['Customs Clearance','Land Freight','Warehousing']
  },
  'Air Freight':{
    cargoEn:['Pharmaceutical samples','Urgent machine spares','Diagnostic equipment','High-value electronics','Time-critical documents','Small consolidated cartons'],cargoAr:['عينات أدوية','قطع غيار عاجلة','معدات تشخيص','إلكترونيات عالية القيمة','مستندات حساسة للوقت','كراتين صغيرة مجمعة'],
    handleEn:['Express and consolidated options','Chargeable-weight review','Origin pickup and airport handoff','Air waybill and permit coordination','Cairo arrival and release planning','Temperature and handling requirements review'],handleAr:['خيارات الشحن السريع والمجمع','مراجعة الوزن الحجمي الخاضع للشحن','استلام المنشأ والتسليم للمطار','تنسيق بوليصة الجو والتصاريح','تخطيط الوصول والإفراج بالقاهرة','مراجعة متطلبات الحرارة والمناولة'],
    stepsEn:['Send dimensions, gross weight and commodity details','Check flight availability, restrictions and chargeable weight','Confirm booking, permits and air-waybill data','Monitor uplift and arrival milestones','Coordinate airport clearance and final delivery'],stepsAr:['إرسال الأبعاد والوزن الإجمالي وبيانات البضاعة','مراجعة الرحلات والقيود والوزن الخاضع للشحن','تأكيد الحجز والتصاريح وبيانات بوليصة الجو','متابعة الإقلاع ومحطات الوصول','تنسيق تخليص المطار والتسليم النهائي'],
    faqEn:[['How is air chargeable weight calculated?','The carrier compares gross weight with volumetric weight; the higher value is generally chargeable.'],['Can regulated goods move by air?','Acceptance depends on commodity classification, permits, packaging and airline approval.'],['Do you handle Cairo airport clearance?','Airport release can be coordinated when included in the confirmed service scope.']],faqAr:[['كيف يُحسب الوزن الجوي؟','تقارن شركة الطيران الوزن الفعلي بالحجمي، ويُحسب عادةً الأعلى.'],['هل يمكن شحن بضائع خاضعة للرقابة جوًا؟','يعتمد القبول على تصنيف البضاعة والتصاريح والتعبئة وموافقة شركة الطيران.'],['هل تنسقون تخليص مطار القاهرة؟','يمكن تنسيق الإفراج بالمطار إذا كان ضمن نطاق الخدمة المؤكد.']],
    related:['Customs Clearance','Door to Door','International Logistics']
  },
  'Land Freight':{
    cargoEn:['Containerized imports','Palletized retail stock','Oversized machinery','Hazardous cargo (approved)','Temperature-sensitive goods','Project cargo and steel'],cargoAr:['واردات داخل حاويات','بضائع تجزئة على طبالي','معدات كبيرة الحجم','بضائع خطرة (بعد الاعتماد)','بضائع حساسة للحرارة','شحنات مشروعات وحديد'],
    handleEn:['Overland flatbeds and standard trailers','Step-deck and low-bed equipment','Hazmat routing subject to approvals','Protect-from-freeze planning when needed','Port drayage and cross-border coordination','Route, axle and delivery-window checks'],handleAr:['سطحات برية ومقطورات عادية','مقطورات Step Deck ولوابد','مسارات للبضائع الخطرة بعد الموافقات','تدابير الحماية من التجمد عند الحاجة','سحب من الميناء وتنسيق عبر الحدود','مراجعة الطريق والمحاور وموعد التسليم'],
    stepsEn:['Confirm cargo dimensions, weight and loading points','Select trailer type and check route restrictions','Arrange permits, safety data and border documents','Dispatch vehicle and share milestone updates','Deliver, unload and collect proof of delivery'],stepsAr:['تأكيد أبعاد البضاعة ووزنها ومواقع التحميل','اختيار المقطورة ومراجعة قيود الطريق','تجهيز التصاريح وبيانات السلامة ومستندات الحدود','إرسال المركبة ومشاركة تحديثات مراحل النقل','التسليم والتفريغ واستلام إثبات التسليم'],
    faqEn:[['Can you provide step-deck or flatbed trucks?','Equipment is requested to match dimensions, weight and route availability.'],['How is hazmat accepted?','Classification, safety data, packaging and permits must be reviewed before dispatch.'],['Can you protect cargo from freezing?','Protect-from-freeze measures can be planned when suitable equipment and route conditions allow.']],faqAr:[['هل يتوفر Step Deck أو Flatbed؟','يتم طلب المعدة المناسبة للأبعاد والوزن وتوافر المسار.'],['كيف يتم قبول البضائع الخطرة؟','تتم مراجعة التصنيف وبيانات السلامة والتعبئة والتصاريح قبل التحرك.'],['هل يمكن حماية البضاعة من التجمد؟','يمكن التخطيط للحماية عند توافر المعدة المناسبة وظروف المسار.']],
    related:['Project Cargo','Customs Clearance','Door to Door']
  },
  'Customs Clearance':{
    cargoEn:['Regulated imports','Food and agricultural goods','Medical devices','Industrial machinery','Consumer products','Temporary project equipment'],cargoAr:['واردات خاضعة للرقابة','أغذية ومنتجات زراعية','أجهزة طبية','معدات صناعية','منتجات استهلاكية','معدات مشروعات مؤقتة'],
    handleEn:['Nafeza data preparation and filing support','ACID and CargoX document cross-check','HS-code pre-flight review','GOEIC, EDA and NFSA flag identification','Permit and certificate checklist','Release coordination and customs handoff'],handleAr:['تجهيز بيانات نافذة ودعم التسجيل','مطابقة مستندات ACID وCargoX','مراجعة أولية للبند الجمركي','تحديد مؤشرات GOEIC وEDA وNFSA','قائمة مراجعة التصاريح والشهادات','تنسيق الإفراج والتسليم الجمركي'],
    stepsEn:['Collect invoice, packing list and importer data','Review HS classification and potential agency controls','Coordinate ACID and required platform documents','Submit or follow up through the authorized importer workflow','Coordinate assessment, release and terminal exit'],stepsAr:['جمع الفاتورة وقائمة التعبئة وبيانات المستورد','مراجعة التصنيف الجمركي والجهات الرقابية المحتملة','تنسيق ACID ومستندات المنصة المطلوبة','التقديم أو المتابعة عبر مسار المستورد المعتمد','تنسيق التقييم والإفراج والخروج من المحطة'],
    faqEn:[['Is the ACID check an official approval?','No. It is a pre-flight format and document review; official Nafeza confirmation is required.'],['Which documents are commonly reviewed?','Commercial invoice, packing list, bill of lading or air waybill, ACID details and permits as applicable.'],['Can you confirm the correct HS code?','We can flag inconsistencies for review; final classification must be confirmed by the importer and customs authority.']],faqAr:[['هل فحص ACID موافقة رسمية؟','لا. هو مراجعة أولية للتنسيق والمستندات؛ ويلزم اعتماد نافذة الرسمي.'],['ما المستندات التي تتم مراجعتها عادة؟','الفاتورة التجارية وقائمة التعبئة وبوليصة الشحن وبيانات ACID والتصاريح حسب الحالة.'],['هل تؤكدون البند الجمركي الصحيح؟','يمكن رصد عدم الاتساق للمراجعة؛ ويجب تأكيد التصنيف النهائي من المستورد والجهة الجمركية.']],
    related:['Sea Freight','Warehousing','International Logistics']
  },
  'Warehousing':{
    cargoEn:['Palletized FMCG','Seasonal retail inventory','Spare-parts stock','Bonded imported goods','Cross-dock shipments','Project materials'],cargoAr:['سلع استهلاكية على طبالي','مخزون تجزئة موسمي','مخزون قطع غيار','بضائع مستوردة بالمخازن الجمركية','شحنات عبور مباشر','مواد مشروعات'],
    handleEn:['Customs-bonded warehousing coordination','Receipt, count and condition records','Inventory location and stock reporting','Palletizing, labeling and order preparation','Cross-docking and dispatch scheduling','Release against approved warehouse instructions'],handleAr:['تنسيق التخزين بالمخازن الجمركية','تسجيل الاستلام والعد والحالة','تحديد مواقع المخزون وتقاريره','التعبئة على طبالي ووضع الملصقات وتجهيز الطلبات','العبور المباشر وجدولة الإرسال','الصرف وفق تعليمات المخزن المعتمدة'],
    stepsEn:['Define storage, handling and inventory requirements','Confirm facility, service scope and customs status','Book inbound slot and verify shipment documents','Receive, record and report inventory','Release, cross-dock or dispatch against instruction'],stepsAr:['تحديد احتياجات التخزين والمناولة والمخزون','تأكيد المنشأة ونطاق الخدمة والوضع الجمركي','حجز موعد الدخول ومراجعة مستندات الشحنة','استلام المخزون وتسجيله وإعداد تقريره','الصرف أو العبور أو الإرسال حسب التعليمات'],
    faqEn:[['What does bonded warehousing mean?','Eligible imported goods may be stored under customs control subject to local rules and approvals.'],['Can inventory be split for staged release?','Release planning can be coordinated subject to the warehouse contract and customs status.'],['Do you provide inventory reports?','Reporting frequency and format are agreed as part of the confirmed warehouse scope.']],faqAr:[['ما المقصود بالمخزن الجمركي؟','يمكن تخزين بضائع مستوردة مؤهلة تحت الرقابة الجمركية وفق اللوائح والموافقات المحلية.'],['هل يمكن صرف المخزون على دفعات؟','يمكن تنسيق الصرف المرحلي حسب عقد المخزن والوضع الجمركي.'],['هل تتوفر تقارير للمخزون؟','يتم الاتفاق على دورية التقارير وصيغتها ضمن نطاق خدمة التخزين المؤكد.']],
    related:['Customs Clearance','Sea Freight','Door to Door']
  },
  'Door to Door':{
    cargoEn:['Factory-ready machinery','Retail replenishment stock','E-commerce cartons','Office and fit-out supplies','Spare parts','Packaged food (approved)'],cargoAr:['معدات جاهزة من المصنع','مخزون تجزئة للتجديد','كراتين تجارة إلكترونية','مستلزمات مكاتب وتجهيز','قطع غيار','أغذية معبأة (بعد الاعتماد)'],
    handleEn:['Origin pickup and export coordination','International freight booking','Customs and permit coordination by scope','Port-to-warehouse inland delivery','Milestone ownership and shipment updates','Delivery appointment and proof of handover'],handleAr:['استلام المنشأ وتنسيق التصدير','حجز الشحن الدولي','تنسيق الجمارك والتصاريح حسب النطاق','النقل من الميناء إلى المخزن','متابعة المراحل وتحديثات الشحنة','موعد التسليم وإثبات الاستلام'],
    stepsEn:['Share supplier, cargo, destination and delivery terms','Map pickup, international freight and destination scope','Confirm quote, documents and responsibilities in writing','Coordinate shipment milestones and clearance','Deliver to the named location and close the handover'],stepsAr:['إرسال بيانات المورد والبضاعة والوجهة وشروط التسليم','تحديد نطاق الاستلام والشحن الدولي وخدمات الوصول','تأكيد العرض والمستندات والمسؤوليات كتابيًا','تنسيق مراحل الشحنة والتخليص','التسليم للموقع المحدد وإتمام الاستلام'],
    faqEn:[['Does door-to-door automatically include duties?','No. DAP/DDP and duty responsibility must be explicitly confirmed in the quote.'],['Can you collect from multiple suppliers?','Multi-pickup plans can be reviewed and quoted based on locations and cargo readiness.'],['What is needed for a reliable quote?','Supplier location, cargo data, destination address, Incoterm and required delivery date.']],faqAr:[['هل تشمل خدمة الباب للباب الرسوم تلقائيًا؟','لا. يجب تأكيد DAP/DDP ومسؤولية الرسوم صراحةً في العرض.'],['هل يمكن الاستلام من موردين متعددين؟','يمكن دراسة الاستلام من مواقع متعددة وتسعيره حسب المواقع وجاهزية البضاعة.'],['ما المطلوب لعرض سعر دقيق؟','موقع المورد وبيانات البضاعة وعنوان الوصول وشروط التسليم والموعد المطلوب.']],
    related:['Sea Freight','Land Freight','Customs Clearance']
  },
  'Project Cargo':{
    cargoEn:['Oversized production lines','Power-generation equipment','Port cranes and components','Offshore modules','Steel structures','RO-RO vehicles and rolling stock'],cargoAr:['خطوط إنتاج كبيرة الحجم','معدات توليد الطاقة','أوناش الموانئ ومكوناتها','وحدات مشروعات بحرية','هياكل فولاذية','مركبات وبضائع RO-RO'],
    handleEn:['Breakbulk and RO-RO customs-clearance coordination','Flat-rack, open-top and heavy-lift planning','Port and offshore marine construction logistics','Dimensional survey and route engineering','Crane, rigging and lashing coordination','Permits, lifting plans and delivery sequencing'],handleAr:['تنسيق تخليص البضائع السائبة وRO-RO','تخطيط Flat-Rack وOpen-Top والرفع الثقيل','لوجستيات إنشاءات الموانئ والمشروعات البحرية','معاينة الأبعاد وهندسة المسار','تنسيق الأوناش والرفع والتربيط','التصاريح وخطط الرفع وتسلسل التسليم'],
    stepsEn:['Collect drawings, weights, dimensions and center of gravity','Survey port handling, route and final-site constraints','Select vessel, equipment, lifting and lashing plan','Obtain permits and align customs and project sequence','Supervise loading, transit milestones and site delivery'],stepsAr:['جمع الرسومات والأوزان والأبعاد ومركز الثقل','معاينة مناولة الميناء وقيود الطريق والموقع النهائي','اختيار السفينة والمعدات وخطة الرفع والتربيط','استخراج التصاريح ومواءمة الجمارك وتسلسل المشروع','متابعة التحميل ومراحل النقل والتسليم للموقع'],
    faqEn:[['Do you handle RO-RO and breakbulk?','They can be coordinated subject to vessel schedule, cargo acceptance and port capability.'],['Is a route survey always needed?','Oversized or heavy cargo generally needs route and site checks before dispatch.'],['Can offshore project cargo be insured?','Ocean, air or inland cargo insurance options can be requested and confirmed separately.']],faqAr:[['هل تنسقون RO-RO والبضائع السائبة؟','يمكن التنسيق حسب جدول السفينة وقبول البضاعة وإمكانات الميناء.'],['هل يلزم دائمًا معاينة الطريق؟','تحتاج الشحنات الضخمة أو الثقيلة عادةً لمراجعة الطريق والموقع قبل التحرك.'],['هل يمكن تأمين شحنات المشروعات البحرية؟','يمكن طلب خيارات تأمين بحري أو جوي أو بري وتأكيدها بشكل منفصل.']],
    related:['Land Freight','Customs Clearance','International Logistics']
  },
  'International Logistics':{
    cargoEn:['Multi-country supplier orders','Insured containerized cargo','Air and inland consignments','Seasonal sourcing programs','Vendor-consolidated shipments','Customer production inputs'],cargoAr:['طلبات موردين من دول متعددة','بضائع حاويات مؤمنة','شحنات جوية وبرية','برامج توريد موسمية','شحنات مجمعة من موردين','مدخلات إنتاج العملاء'],
    handleEn:['Customer Implant Service and on-site coordination','Ocean, air and inland cargo insurance options','Supplier follow-up and shipment consolidation','Customs-bonded warehousing coordination','International trade and document workflow','Milestone visibility and exception escalation'],handleAr:['خدمة Customer Implant والتنسيق بالموقع','خيارات تأمين البضائع بحريًا وجويًا وبريًا','متابعة الموردين وتجميع الشحنات','تنسيق المخازن الجمركية','تنسيق التجارة الدولية ودورة المستندات','متابعة المراحل وتصعيد الاستثناءات'],
    stepsEn:['Map suppliers, buying terms, cargo and delivery needs','Design the coordination and insurance scope','Confirm services, exclusions and responsibilities','Coordinate bookings, documents and warehouse milestones','Review delivery performance and resolve shipment exceptions'],stepsAr:['حصر الموردين وشروط الشراء والبضائع واحتياجات التسليم','تصميم نطاق التنسيق والتأمين','تأكيد الخدمات والاستثناءات والمسؤوليات','تنسيق الحجوزات والمستندات ومراحل التخزين','مراجعة أداء التسليم ومعالجة استثناءات الشحن'],
    faqEn:[['What is Customer Implant Service?','A dedicated SLS coordinator can work alongside the customer team under an agreed scope.'],['Which cargo insurance modes can be requested?','Ocean, air and inland cover options are referred for confirmation based on the shipment and policy terms.'],['Can you manage customs-bonded storage?','We can coordinate suitable bonded-warehouse options subject to local approval and availability.']],faqAr:[['ما هي خدمة Customer Implant؟','يمكن تخصيص منسق من SLS للعمل بالتعاون مع فريق العميل وفق نطاق متفق عليه.'],['ما أنواع تأمين البضائع الممكن طلبها؟','يمكن طلب تغطية بحرية أو جوية أو برية وتأكيدها وفق الشحنة وشروط الوثيقة.'],['هل يمكن تنسيق التخزين الجمركي؟','يمكن تنسيق خيارات مخازن جمركية مناسبة حسب الموافقات المحلية والتوافر.']],
    related:['Sea Freight','Warehousing','Door to Door']
  },
  'Shipping Agencies & Vessel Husbandry':{
    overview:{
      en:'Smart Logistics Solutions (SLS), established in 2016, provides 24/7 Egyptian port-call coordination for ship owners, charterers, ship managers and offshore marine operators. Port coverage: Alexandria, El Dekheila, Damietta, Port Said, Ain Sokhna and Suez. The scope is confirmed against each port call and vessel requirements.',
      ar:'تقدم Smart Logistics Solutions (SLS)، المؤسسة عام 2016، تنسيقًا لزيارات السفن بالموانئ المصرية على مدار 24 ساعة لملاك السفن والمستأجرين ومديري السفن ومشغلي الأعمال البحرية. تغطي الخدمة: الإسكندرية، الدخيلة، دمياط، بورسعيد، العين السخنة والسويس. يتم تأكيد نطاق التنسيق وفق متطلبات كل زيارة وميناء.'
    },
    portsCovered:{
      en:'Alexandria, El Dekheila, Damietta, Port Said, Ain Sokhna and Suez',
      ar:'الإسكندرية، الدخيلة، دمياط، بورسعيد، العين السخنة والسويس'
    },
    contactDesk:{
      en:'142 Galal Eldesoky St., Office 4, Alexandria | (+2) 03 4049232/3 | +20 1280203030 | +20 1004194143 | info@sls-eg.com',
      ar:'142 Galal Eldesoky St., Office 4, Alexandria | (+2) 03 4049232/3 | +20 1280203030 | +20 1004194143 | info@sls-eg.com'
    },
    whyChooseSLS:{
      en:'Our Alexandria office is close to Alexandria Port, supporting local port-call coordination through a 24/7 desk. SLS also coordinates port and offshore marine construction support, aligning vessel services, cargo operations, crews and local stakeholders.',
      ar:'يقع مكتبنا في الإسكندرية بالقرب من ميناء الإسكندرية، بما يدعم تنسيق زيارات الميناء عبر مكتب متاح على مدار 24 ساعة. كما تنسق SLS دعم سفن إنشاءات الموانئ والمشروعات البحرية، ومواءمة خدمات السفينة وعمليات البضائع والطاقم والجهات المحلية.'
    },
    cargoEn:['Container vessels','Bulk carriers','General cargo ships','Offshore support vessels','Marine construction vessels','Project and breakbulk vessels'],
    cargoAr:['سفن الحاويات','سفن البضائع السائبة','سفن البضائع العامة','سفن الدعم البحري','سفن الإنشاءات البحرية','سفن المشروعات والبضائع السائبة'],
    agencyServicesIncluded:{
      en:['Berth coordination and port-call planning','Loading and discharging supervision','Statement of Facts (SOF) preparation and operational reporting','Crew handling, transfers and welfare coordination','Cash to Master arrangements and ship-spares clearance coordination','Bunkers, lubricants and provisions supply coordination','Fresh-water supply and port-service clearances','Liaison with local port, customs, immigration and maritime authorities','Offshore marine vessel support for construction and project operations'],
      ar:['تنسيق الرصيف والتخطيط لزيارة الميناء','الإشراف على عمليات التحميل والتفريغ','إعداد بيان الحقائق (SOF) والتقارير التشغيلية','تنسيق شؤون الطاقم وانتقالاته واحتياجاته','تنسيق العهدة النقدية للربان وتخليص قطع غيار السفن','تنسيق توريد الوقود والزيوت والمؤن','تنسيق المياه العذبة وتصاريح الخدمات بالميناء','التواصل مع سلطات الميناء والجمارك والهجرة والجهات البحرية المحلية','دعم سفن الأعمال البحرية والإنشاءات والمشروعات']
    },
    whatWeHandle:{
      en:['PDA/FDA disbursement accounts: preparation, follow-up and close-out','Pilotage and towage coordination','Port, customs, immigration and local-authority formalities','Vessel husbandry and local attendance','Terminal and stevedore alignment for cargo operations','Offshore construction vessel and marine-project support'],
      ar:['إعداد ومتابعة وإقفال حسابات مصروفات الميناء التقديرية والنهائية (PDA/FDA)','تنسيق الإرشاد والقطر','إجراءات الميناء والجمارك والهجرة والجهات المحلية','رعاية السفينة والمتابعة المحلية','التنسيق مع المحطة وعمال الشحن والتفريغ لعمليات البضائع','دعم سفن الإنشاءات البحرية والمشروعات']
    },
    howItWorks:{
      en:['Appoint SLS','Prepare the Call','Attend the Vessel','Support Cargo & Crew','Close the Call & Issue FDA'],
      ar:['تعيين SLS وكيلًا للسفينة','التحضير للزيارة','استقبال ومتابعة السفينة','دعم البضائع والطاقم','إقفال الزيارة وإصدار FDA']
    },
    requiredDocs:{
      en:['Vessel Particulars / Q88','ETA & Port','Crew List','Cargo Manifest','PDA Request'],
      ar:['بيانات السفينة / Q88','موعد الوصول والميناء','قائمة الطاقم','بيان البضائع','طلب تقدير PDA']
    },
    serviceFaqs:{
      en:[
        ['Who can appoint SLS?','Ship owners, charterers, ship managers and offshore marine operators can request SLS appointment for a port call.'],
        ['What does husbandry include?','It can include crew handling, Cash to Master, ship-spares, bunkers and provisions coordination, local clearances and vessel attendance, subject to the confirmed port-call scope.'],
        ['How do I get a PDA estimate?','Send the vessel particulars or Q88, ETA, port, crew and cargo details, and requested services to info@sls-eg.com or call (+2) 03 4049232/3.']
      ],
      ar:[
        ['من يمكنه تعيين SLS؟','يمكن لملاك السفن والمستأجرين ومديري السفن ومشغلي الأعمال البحرية طلب تعيين SLS لزيارة الميناء.'],
        ['ماذا تشمل رعاية السفينة؟','قد تشمل تنسيق شؤون الطاقم والعهدة النقدية للربان وقطع الغيار والوقود والمؤن والتصاريح المحلية ومتابعة السفينة، حسب نطاق الزيارة المؤكد.'],
        ['كيف أحصل على تقدير PDA؟','أرسل بيانات السفينة أو Q88 وموعد الوصول والميناء وبيانات الطاقم والبضائع والخدمات المطلوبة إلى info@sls-eg.com أو اتصل على (+2) 03 4049232/3.']
      ]
    },
    relatedServices:[
      {id:'Customs Clearance',en:'Customs Clearance',ar:'التخليص الجمركي'},
      {id:'Sea Freight',en:'Sea Freight (FCL & LCL)',ar:'الشحن البحري (FCL وLCL)'},
      {id:'Project Cargo',en:'Project Cargo & Marine Construction',ar:'شحن المشروعات والإنشاءات البحرية'}
    ]
  }
};
const INDUSTRIES=[
  {en:'Pharmaceuticals & Cold-Chain',ar:'الأدوية وسلاسل التبريد',descEn:'Temperature-aware air and ocean coordination, permits and handling checks.',descAr:'تنسيق جوي وبحري يراعي الحرارة والتصاريح ومراجعة متطلبات المناولة.'},
  {en:'Port & Offshore Marine Construction',ar:'إنشاءات الموانئ والمشروعات البحرية',descEn:'Project cargo, breakbulk and delivery sequencing for port and offshore works.',descAr:'شحن مشروعات وبضائع سائبة وتسلسل التسليم لأعمال الموانئ والبحر.'},
  {en:'Industrial Machinery',ar:'الماكينات والمعدات الصناعية',descEn:'Heavy-lift, out-of-gauge planning and inland delivery coordination.',descAr:'تخطيط الرفع الثقيل والأبعاد الخاصة وتنسيق النقل الداخلي.'},
  {en:'Agriculture & Frozen',ar:'الزراعة والمنتجات المجمدة',descEn:'Reefer capacity, seasonal exports and cold-chain handoffs.',descAr:'سعات الحاويات المبردة والصادرات الموسمية وتسليمات سلسلة التبريد.'},
  {en:'Automotive / RORO',ar:'السيارات وشحن RO-RO',descEn:'Vehicle and rolling cargo coordination with port and customs handling.',descAr:'تنسيق المركبات والبضائع ذاتية الحركة مع مناولة الميناء والجمارك.'},
  {en:'Retail & FMCG',ar:'التجزئة والسلع الاستهلاكية',descEn:'Container programs, consolidated cargo and warehouse replenishment.',descAr:'برامج الحاويات والشحنات المجمعة وتجديد مخزون المستودعات.'}
];
const TRADE_GUIDES=[
  {en:'Nafeza, ACID & CargoX',ar:'نافذة وACID وCargoX',descEn:'Sequence importer registration, ACID issuance and document matching before loading.',descAr:'رتّب تسجيل المستورد وإصدار ACID ومطابقة المستندات قبل التحميل.',href:'#services'},
  {en:'FOB vs CIF: check the landed cost',ar:'FOB أم CIF: راجع التكلفة النهائية',descEn:'Compare origin freight, destination THC, delivery order, free days and clearance scope.',descAr:'قارن نولون المنشأ ومصاريف الميناء وأمر التسليم وأيام السماح ونطاق التخليص.',href:'#tools'},
  {en:'LCL vs 20ft vs air · the 167 kg rule',ar:'LCL أم 20 قدم أم جوي · قاعدة 167 كجم',descEn:'Compare CBM, chargeable air weight and shipment readiness; ask for a route-specific quote.',descAr:'قارن الحجم والوزن الجوي وموعد الجاهزية واطلب عرضًا خاصًا بالمسار.',href:'#tools'},
  {en:'Bonded warehousing & customer implants',ar:'المخازن الجمركية وخدمة Customer Implant',descEn:'Understand controlled storage, staged releases and an embedded operations coordinator.',descAr:'تعرف على التخزين الخاضع للرقابة والصرف المرحلي ومنسق العمليات لدى العميل.',href:'#services'}
];
const DETAIL_TITLES={en:['Operational Overview','Cargo Examples','What We Handle','How It Works','Required Documents','Service FAQs','Related Services','Why Choose SLS','Agency Services Included'],ar:['نظرة تشغيلية','أمثلة للبضائع','ما نتولاه','آلية العمل','المستندات المطلوبة','أسئلة الخدمة','خدمات ذات صلة','لماذا تختار SLS؟','خدمات التوكيل المشمولة']};
const HERO_SLIDES=[
  {kEn:'GLOBAL FREIGHT & CUSTOMS PARTNER',kAr:'شريكك العالمي للشحن والجمارك',tEn:'SHIP SMARTER.<br>CLEAR WITH <em>ZERO DELAYS.</em>',tAr:'اشحن بذكاء.<br>وخلّص جماركك <em>بدون تأخير.</em>',dEn:'Avoid port demurrage, ACID rejections, and hidden destination fees. We coordinate shipments to most global ports through overseas agents; availability is confirmed per route.',dAr:'تجنب غرامات الأرضيات ورفض الـ ACID ومصاريف الوصول غير المتوقعة. ننسق الشحن إلى معظم الموانئ العالمية عبر وكلاء بالخارج، مع تأكيد التغطية لكل مسار.',bg:'./assets/services/port-operations.webp'},
  {kEn:'PRIORITY AIR CARGO & EXPRESS',kAr:'شحن جوي عاجل وأولوية حجز',tEn:'FLY FASTER.<br>CLEAR <em>WITHOUT DELAYS.</em>',tAr:'انقل أسرع.<br>وخلّص <em>بدون تأخير.</em>',dEn:'Time-definite air corridors connecting Asia, Europe, GCC & Americas directly to Cairo Airport with rapid tarmac customs clearance.',dAr:'ممرات شحن جوي تربط آسيا وأوروبا والخليج والأمريكتين بمطار القاهرة مع إنهاء سريع لإجراءات الإفراج.',bg:'./assets/services/air-cargo.webp'},
  {kEn:'NAFEZA · ACID · INLAND HAULAGE',kAr:'نافذة · ACID · النقل البري',tEn:'PORT TO DOOR.<br>ZERO <em>SURPRISES.</em>',tAr:'من الميناء للباب.<br>بدون <em>مفاجآت.</em>',dEn:'Pre-arrival document audit, HS verification, and dedicated inland container haulage that keeps your production running on schedule.',dAr:'مراجعة مسبقة للمستندات وتدقيق البنود الجمركية ونقل بري للحاويات يضمن استمرار إنتاجك في موعده.',bg:'./assets/services/warehouse.webp'}
];
const INCOTERMS={
  EXW:{tEn:'EXW — Ex Works (Origin Factory)',tAr:'EXW — التسليم في مصنع البائع',dEn:'Seller packs at factory; Buyer handles pickup, export, freight & Egypt customs.',dAr:'البائع يجهز البضاعة بالمصنع؛ المشتري يتحمل النقل والتصدير والشحن وجمارك مصر.',sEn:'Factory readiness',sAr:'تجهيز بالمصنع',bEn:'All freight & customs',bAr:'كامل الشحن والجمارك'},
  FOB:{tEn:'FOB — Free On Board (Origin Port)',tAr:'FOB — التسليم على السفينة',dEn:'Best control: Seller loads vessel; Buyer picks carrier, sea rate & free days.',dAr:'الأفضل للمستورد: البائع يحمّل على المركب وأنت تتحكم بالخط الملاحي وأيام السماح.',sEn:'Origin & export',sAr:'النقل والتصدير',bEn:'Ocean freight & Egypt customs',bAr:'النولون وجمارك مصر'},
  CIF:{tEn:'CIF — Cost, Insurance & Freight',tAr:'CIF — التكلفة والتأمين والشحن',dEn:'Seller pays sea freight & min. insurance; Buyer pays destination THC & duties.',dAr:'البائع يدفع النولون والتأمين؛ المشتري يدفع مصاريف الميناء والجمارك.',sEn:'Sea freight & min. insurance',sAr:'النولون والتأمين',bEn:'THC, duties & trucking',bAr:'الميناء والجمارك والنقل'},
  DAP:{tEn:'DAP — Delivered at Place',tAr:'DAP — التسليم في مكان الوصول',dEn:'Seller delivers to Egypt destination excluding import clearance & duties.',dAr:'البائع يوصل للمكان المتفق عليه عدا التخليص والرسوم الجمركية.',sEn:'Transit to destination',sAr:'الشحن حتى الوصول',bEn:'Clearance & duties',bAr:'التخليص والرسوم'},
  DDP:{tEn:'DDP — Delivered Duty Paid',tAr:'DDP — التسليم خالص الرسوم',dEn:'Turnkey door delivery covering freight, customs clearance & duties.',dAr:'تسليم لباب مخزنك شامل الشحن والتخليص والجمارك والنقل.',sEn:'Freight, clearance & duties',sAr:'الشحن والجمارك والتوصيل',bEn:'Offloading only',bAr:'الاستلام فقط'}
};
const TMS_SHIPMENTS=window.SLSTrackingProvider.list();
const TMS_FEATURES=[
  {tab:'map',en:'LOCAL TRACKING DEMO',ar:'معاينة التتبع المحلية',dEn:'A sample vessel and flight view for interface preview; it is not connected to carrier systems.',dAr:'مسارات سفن وطائرات تجريبية لمعاينة الواجهة؛ لا يوجد اتصال بأنظمة الناقلين.'},
  {tab:'docs',en:'SAMPLE ARRIVAL ALERT',ar:'مثال لتنبيه الوصول',dEn:'Illustrative 48-hour alert only. The demo does not send notifications.',dAr:'تنبيه توضيحي قبل الوصول بـ 48 ساعة؛ لا يرسل العرض إشعارات فعلية.'},
  {tab:'events',en:'SAMPLE STATUS TIMELINE',ar:'خط زمني تجريبي',dEn:'Example loading, sailing and gate-out milestones for preview purposes.',dAr:'أمثلة لمراحل التحميل والإبحار والخروج من الميناء للمعاينة فقط.'},
  {tab:'docs',en:'NOTIFICATION PREVIEW',ar:'معاينة الإشعارات',dEn:'WhatsApp and email alert examples are shown; no messages are sent.',dAr:'تظهر أمثلة لتنبيهات واتساب والبريد؛ لا يتم إرسال رسائل.'},
  {tab:'routing',en:'SAMPLE SHIPMENT DASHBOARD',ar:'لوحة شحنات تجريبية',dEn:'Browse three local sample records across sea, air and land services.',dAr:'استعرض ثلاثة سجلات محلية تجريبية للشحن البحري والجوي والبري.'},
  {tab:'docs',en:'DOCUMENT CHECKLIST PREVIEW',ar:'معاينة قائمة المستندات',dEn:'ACID and document labels are illustrative; no live customs validation occurs.',dAr:'بيانات ACID والمستندات توضيحية؛ لا يحدث تحقق جمركي فعلي.'},
  {tab:'events',en:'PLANNING GUIDANCE',ar:'إرشادات للتخطيط',dEn:'All dates and milestones are sample data; confirm shipment details with your carrier.',dAr:'كل التواريخ والمراحل تجريبية؛ أكد بيانات الشحنة مع الناقل.'},
  {tab:'map',en:'LOCAL DEMO DATA',ar:'بيانات محلية تجريبية',dEn:'Preview the tracking interface without customer accounts or live shipment data.',dAr:'عاين واجهة التتبع دون حسابات عملاء أو بيانات شحن حقيقية.'}
];
const FAQS=[
  {qEn:'Can you arrange shipments to international ports?',qAr:'هل يمكنكم ترتيب الشحن إلى الموانئ العالمية؟',aEn:'We coordinate shipments to most global ports through overseas agents. Route availability, carrier, and service scope are confirmed before quotation.',aAr:'ننسق الشحن إلى معظم الموانئ العالمية عبر وكلاء بالخارج، ونؤكد توافر خط السير والناقل ونطاق الخدمة قبل التسعير.'},
  {qEn:'When should I issue the ACID number?',qAr:'متى يتم إصدار رقم الـ ACID؟',aEn:'At least 48h before loading, shown on B/L, invoice & CargoX.',aAr:'قبل الشحن بـ 48 ساعة على الأقل مع طباعته على البوليصة ورفعه عبر CargoX.'},
  {qEn:'When is 20ft FCL cheaper than LCL?',qAr:'متى تكون الحاوية 20ft أوفر من LCL؟',aEn:'There is no fixed break-even point: compare the full LCL quote with 20ft freight, origin and destination charges for your route.',aAr:'لا توجد نقطة تعادل ثابتة؛ قارن عرض LCL الكامل بنولون ورسوم حاوية 20 قدم من وإلى مسارك.'},
  {qEn:'How do you prevent port demurrage?',qAr:'كيف تتجنبون غرامات الأرضيات؟',aEn:'Early document checks, pre-arrival filing and confirmed free days help reduce risk; actual terms vary by carrier and port.',aAr:'تساعد مراجعة المستندات والتقديم قبل الوصول وتأكيد أيام السماح في تقليل المخاطر؛ وتختلف الشروط حسب الناقل والميناء.'},
  {qEn:'What does the air 167 kg per CBM rule mean?',qAr:'ما معنى قاعدة 167 كجم لكل متر مكعب في الشحن الجوي؟',aEn:'A common air volumetric divisor is 6,000 cm³/kg, equivalent to about 167 kg per CBM. Carrier rules can differ; verify the quote.',aAr:'من معاملات الوزن الحجمي الشائعة 6000 سم³/كجم، أي نحو 167 كجم للمتر المكعب. قد تختلف قواعد الناقل؛ راجع العرض.'},
  {qEn:'What is the FOB vs CIF trap?',qAr:'ما مصيدة FOB مقابل CIF؟',aEn:'A low CIF offer may exclude destination THC, delivery order, handling, storage and clearance. Compare all listed charges, not just freight.',aAr:'قد لا يشمل عرض CIF المنخفض تداول الميناء وأمر التسليم والمناولة والتخزين والتخليص. قارن جميع الرسوم وليس النولون فقط.'},
  {qEn:'How do Nafeza, ACID and CargoX fit together?',qAr:'كيف ترتبط نافذة وACID وCargoX؟',aEn:'The importer follows the official Nafeza process for ACID and required documents; CargoX may be used for document exchange where applicable.',aAr:'يتبع المستورد الإجراءات الرسمية لنافذة لإصدار ACID والمستندات المطلوبة؛ وقد تُستخدم CargoX لتبادل المستندات عند انطباق ذلك.'},
  {qEn:'Is the 19-digit ACID validator an official check?',qAr:'هل مدقق ACID من 19 رقمًا اعتماد رسمي؟',aEn:'No. It checks the number format only. Confirm the ACID and shipment details in the official Nafeza system.',aAr:'لا. يفحص تنسيق الرقم فقط. أكد رقم ACID وبيانات الشحنة في نظام نافذة الرسمي.'},
  {qEn:'When might GOEIC, EDA or NFSA review apply?',qAr:'متى قد تلزم مراجعة GOEIC أو EDA أو NFSA؟',aEn:'Agency controls depend on the exact product, HS classification and current rules. Treat the site flags as prompts to verify with the relevant authority.',aAr:'تعتمد الرقابة على المنتج وتصنيفه الجمركي واللوائح الحالية. اعتبر مؤشرات الموقع تنبيهًا للتحقق من الجهة المختصة.'},
  {qEn:'What is customs-bonded warehousing?',qAr:'ما المقصود بالتخزين الجمركي؟',aEn:'Eligible goods may be stored under customs control subject to facility approval, local rules and release procedures.',aAr:'يمكن تخزين بضائع مؤهلة تحت الرقابة الجمركية وفق اعتماد المنشأة واللوائح المحلية وإجراءات الصرف.'},
  {qEn:'What is a Customer Implant Service?',qAr:'ما خدمة Customer Implant؟',aEn:'A dedicated logistics coordinator can work alongside a customer team under a defined service scope and agreed operating process.',aAr:'يمكن تخصيص منسق لوجستي للعمل مع فريق العميل وفق نطاق خدمة وآلية تشغيل متفق عليهما.'},
  {qEn:'Can you arrange RO-RO and breakbulk clearance?',qAr:'هل تنسقون تخليص RO-RO والبضائع السائبة؟',aEn:'Project cargo, vessel acceptance, customs documents and port capabilities are reviewed for each shipment before confirmation.',aAr:'تتم مراجعة شحنة المشروع وقبول السفينة ومستندات الجمارك وإمكانات الميناء لكل شحنة قبل التأكيد.'}
];

let currentLang='en',activeServiceId='Sea Freight',activeInco='EXW',activeSlide=0,staticRevealed=false,servicesRevealed=false,faqRevealed=false;
let tmsShipIdx=0,tmsTab='map',tmsOpenAcc=0,tmsAuto=true;const tmsOrder=['map','routing','events','docs'];
let activeTmsShipment=TMS_SHIPMENTS[0];
const STORAGE_KEY='sls-site-state-v1';

function showStorageError(error){
  console.error('SLS local data could not be saved or restored.',error);
  const status=document.getElementById('storageStatus');
  if(status)status.textContent=currentLang==='ar'?'تعذر حفظ البيانات على هذا الجهاز. يمكنك متابعة استخدام الأدوات دون مزامنة.':'Local data could not be saved on this device. You can continue using the tools without sync.';
}
function persistWorkspace(){
  const state={fields:{},toolValues:{},skuRows:typeof getLoadRows==='function'?getLoadRows():[],mapRoute:typeof selRoute==='string'?selRoute:''};
  document.querySelectorAll('#request input[name],#request select[name],#request textarea[name]').forEach(field=>{state.fields[field.name]=field.value;});
  ['cL','cW','cH','cWt','cQty','fobValue','cifValue','oceanEstimate','dutyRate','freeDays','portDays','acidInput','hsInput','mapOrigin','mapDestination'].forEach(id=>{const field=document.getElementById(id);if(field)state.toolValues[id]=field.value;});
  try{
    localStorage.setItem(STORAGE_KEY,JSON.stringify(state));
    const status=document.getElementById('storageStatus');
    if(status)status.textContent=currentLang==='ar'?'تمت مزامنة بيانات الحاسبة والخريطة والعرض على هذا الجهاز.':'Calculator, map and quote details are synced on this device.';
  }catch(error){showStorageError(error);}
}
function restoreWorkspace(){
  try{
    const raw=localStorage.getItem(STORAGE_KEY);
    if(!raw)return null;
    const state=JSON.parse(raw);
    if(!state||typeof state!=='object')throw new Error('Saved workspace data is not an object.');
    const formFields=Array.from(document.querySelectorAll('#request [name]'));
    Object.keys(state.fields||{}).forEach(name=>{const field=formFields.find(item=>item.name===name);if(field)field.value=state.fields[name];});
    Object.keys(state.toolValues||{}).forEach(id=>{const field=document.getElementById(id);if(field)field.value=state.toolValues[id];});
    if(typeof state.mapRoute==='string'&&typeof selRoute!=='undefined'&&FLEET.some(route=>route.id===state.mapRoute))selRoute=state.mapRoute;
    return Array.isArray(state.skuRows)?state.skuRows:null;
  }catch(error){showStorageError(error);return null;}
}

function triggerSwap(el){el.classList.remove('swap-anim');void el.offsetWidth;el.classList.add('swap-anim');}

function renderStaticGrids(){
  const c=staticRevealed?'reveal in':'reveal';
  document.getElementById('gwRow').innerHTML=GATEWAYS.map((g,i)=>'<div class="gw-item '+c+'" style="--d:'+(i*75)+'ms"><span class="gw-dot"></span><div><strong>'+(currentLang==='ar'?g[1]:g[0])+'</strong><small>'+(currentLang==='ar'?g[3]:g[2])+'</small></div></div>').join('');
  document.getElementById('kpiGrid').innerHTML=KPIS.map((k,i)=>'<div class="kpi-card '+c+'" style="--d:'+(i*100)+'ms"><span class="kpi-val">'+k[0]+'</span><strong>'+(currentLang==='ar'?k[2]:k[1])+'</strong><p>'+(currentLang==='ar'?k[4]:k[3])+'</p></div>').join('');
  document.getElementById('painGrid').innerHTML=PAINS.map((p,i)=>'<div class="pain-card '+c+'" style="--d:'+(i*100)+'ms"><div class="pain-top"><span class="tag-prob">'+(currentLang==='ar'?p[1]:p[0])+'</span><div><h3>'+(currentLang==='ar'?p[3]:p[2])+'</h3><p>'+(currentLang==='ar'?p[5]:p[4])+'</p></div></div><div class="pain-bot"><span class="tag-sol">'+(currentLang==='ar'?p[7]:p[6])+'</span><div><strong>'+(currentLang==='ar'?p[9]:p[8])+'</strong><p>'+(currentLang==='ar'?p[11]:p[10])+'</p></div></div></div>').join('');
  if(!staticRevealed){observeReveals(document.getElementById('gwRow'));observeReveals(document.getElementById('kpiGrid'));observeReveals(document.getElementById('painGrid'));}
}

function renderHeroSlide(anim=true){
  const s=HERO_SLIDES[activeSlide],k=document.getElementById('heroKicker'),t=document.getElementById('heroTitle'),d=document.getElementById('heroDesc');
  k.textContent=currentLang==='ar'?s.kAr:s.kEn;t.innerHTML=currentLang==='ar'?s.tAr:s.tEn;d.textContent=currentLang==='ar'?s.dAr:s.dEn;
  document.getElementById('heroBg').style.backgroundImage='url("'+s.bg+'")';if(anim)[k,t,d].forEach(triggerSwap);
}

function renderServices(anim=false){
  const g=document.getElementById('serviceGrid');
  const groupNames={ocean:['Ocean Freight & Containers','الشحن البحري والحاويات'],logistics:['Logistics & Port Services','الخدمات اللوجستية والموانئ'],special:['Specialized Cargo','الشحنات المتخصصة']};
  g.innerHTML=['ocean','logistics','special'].map(group=>'<section class="service-group"><h3 class="service-group-label">'+groupNames[group][currentLang==='ar'?1:0]+'</h3><div class="service-group-cards">'+SERVICES.filter(s=>s.group===group).map((s,i)=>'<button type="button" class="srv-card '+(servicesRevealed?'reveal in':'reveal')+(s.id===activeServiceId?' active':'')+'" style="--d:'+(i*65)+'ms" data-srv="'+s.id+'"><img class="srv-card-photo" src="'+SERVICE_IMAGES[s.id]+'" width="1400" height="900" alt="" aria-hidden="true" loading="lazy" decoding="async"><div class="srv-icon"><svg viewBox="0 0 24 24">'+s.icon+'</svg></div><h3>'+(currentLang==='ar'?s.ar:s.en)+'</h3><small>'+(currentLang==='ar'?(s.subAr||s.sub):s.sub)+'</small></button>').join('')+'</div></section>').join('');
  g.querySelectorAll('.srv-card').forEach(el=>el.onclick=()=>{activeServiceId=el.dataset.srv;servicesRevealed=true;renderServices(true);});
  if(!servicesRevealed)observeReveals(g);
  const s=SERVICES.find(x=>x.id===activeServiceId)||SERVICES[0];
  const details=SERVICE_DETAILS[s.id],lang=currentLang==='ar'?'Ar':'En',titles=DETAIL_TITLES[currentLang];
  const block=(index,content)=>'<section class="service-detail-block"><h4>'+titles[index]+'</h4>'+content+'</section>';
  const list=(items,ordered)=>{const tag=ordered?'ol':'ul';return '<'+tag+'>'+items.map(item=>'<li>'+item+'</li>').join('')+'</'+tag+'>';};
  const localizedSub=currentLang==='ar'?(s.subAr||s.sub):s.sub;
  const relatedItems=details.relatedServices||details.related;
  const related=relatedItems.map(item=>{const id=typeof item==='string'?item:item.id,service=SERVICES.find(entry=>entry.id===id),label=typeof item==='string'?(currentLang==='ar'?service.ar:service.en):item[currentLang];return '<button type="button" data-related="'+id+'">'+label+'</button>';}).join('');
  const overview=details.overview?details.overview[currentLang]:(currentLang==='ar'?s.descAr:s.descEn);
  const ports=details.portsCovered?'<p><strong>'+(currentLang==='ar'?'الموانئ المغطاة: ':'Ports Covered: ')+'</strong>'+details.portsCovered[currentLang]+'</p>':'';
  const contact=details.contactDesk?'<p><strong>'+(currentLang==='ar'?'مكتب التواصل: ':'Contact Desk: ')+'</strong>'+details.contactDesk[currentLang]+'</p>':'';
  const whyChoose=details.whyChooseSLS?block(7,'<p>'+details.whyChooseSLS[currentLang]+'</p>'):'';
  const agencyServices=details.agencyServicesIncluded?block(8,list(details.agencyServicesIncluded[currentLang],false)):'';
  const whatWeHandle=details.whatWeHandle?details.whatWeHandle[currentLang]:details['handle'+lang];
  const howItWorks=details.howItWorks?details.howItWorks[currentLang]:details['steps'+lang];
  const requiredDocs=details.requiredDocs?list(details.requiredDocs[currentLang],false):'<p>'+(currentLang==='ar'?s.docsAr:s.docsEn)+'</p>';
  const serviceFaqs=details.serviceFaqs?details.serviceFaqs[currentLang]:details['faq'+lang];
  document.getElementById('sdKicker').textContent=(currentLang==='ar'?s.ar:s.en).toUpperCase();
  document.getElementById('sdTitle').textContent=(currentLang==='ar'?s.ar:s.en)+' ('+localizedSub+')';
  document.getElementById('sdDesc').textContent=currentLang==='ar'?s.descAr:s.descEn;
  document.getElementById('sdTags').innerHTML=(currentLang==='ar'?s.tagsAr:s.tagsEn).map(t=>'<span class="srv-tag">'+t+'</span>').join('');
  document.getElementById('sdIdeal').textContent=currentLang==='ar'?s.idealAr:s.idealEn;
  document.getElementById('sdDocs').textContent=currentLang==='ar'?s.docsAr:s.docsEn;
  document.getElementById('serviceDetailSections').innerHTML=
    block(0,'<p>'+overview+'</p>'+ports+contact)+
    block(1,list(details['cargo'+lang],false))+
    whyChoose+
    agencyServices+
    block(2,list(whatWeHandle,false))+
    block(3,list(howItWorks,true))+
    block(4,requiredDocs)+
    block(5,list(serviceFaqs.map(pair=>'<strong>'+pair[0]+'</strong> — '+pair[1]),false))+
    block(6,'<div class="service-related">'+related+'</div>');
  document.querySelectorAll('#serviceDetailSections [data-related]').forEach(button=>button.onclick=()=>{activeServiceId=button.dataset.related;servicesRevealed=true;renderServices(true);document.getElementById('srvDetailBox').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});});
  document.getElementById('sdQuoteBtn').onclick=()=>{document.getElementById('quoteService').value=s.id;};
  if(anim)triggerSwap(document.getElementById('srvDetailBox'));
}

function renderIndustries(){
  const grid=document.getElementById('industryGrid');
  grid.innerHTML=INDUSTRIES.map(item=>'<article class="industry-card reveal in"><strong>'+(currentLang==='ar'?item.ar:item.en)+'</strong><p>'+(currentLang==='ar'?item.descAr:item.descEn)+'</p></article>').join('');
}

function renderTradeGuides(){
  const container=document.getElementById('guideCards');
  container.innerHTML=TRADE_GUIDES.map(item=>'<a class="guide-card" href="'+item.href+'"><strong>'+(currentLang==='ar'?item.ar:item.en)+'</strong><small>'+(currentLang==='ar'?item.descAr:item.descEn)+'</small></a>').join('');
}

function updateCalc(){
  const L=Math.max(0,+document.getElementById('cL').value||0),W=Math.max(0,+document.getElementById('cW').value||0),H=Math.max(0,+document.getElementById('cH').value||0),Wt=Math.max(0,+document.getElementById('cWt').value||0),Qty=Math.max(1,+document.getElementById('cQty').value||1);
  const cbm=(L*W*H*Qty)/1e6,actual=Wt*Qty,air=Math.ceil(Math.max(actual,(L*W*H*Qty)/6000));
  let fitEn='Sea LCL',fitAr='تجميع LCL';
  if(cbm>68){const n=Math.ceil(cbm/65);fitEn=n+' × 40HC';fitAr=n+' × 40HC';}else if(cbm>58){fitEn='1 × 40HC';fitAr='حاوية 40HC';}else if(cbm>28){fitEn='1 × 40ft';fitAr='حاوية 40ft';}else if(cbm>14){fitEn='1 × 20ft';fitAr='حاوية 20ft';}
  document.getElementById('resCbm').textContent=cbm.toFixed(2)+' CBM';document.getElementById('resAir').textContent=air.toLocaleString()+' kg';document.getElementById('resFit').textContent=currentLang==='ar'?fitAr:fitEn;
  persistWorkspace();
  return{cbm:cbm.toFixed(2),actual:Math.round(actual),fit:currentLang==='ar'?fitAr:fitEn};
}
['cL','cW','cH','cWt','cQty'].forEach(id=>document.getElementById(id).addEventListener('input',updateCalc));
document.getElementById('applyCalcBtn').onclick=()=>{const r=updateCalc();document.getElementById('quoteVolume').value=r.cbm+' CBM · '+r.actual+' kg ('+r.fit+')';persistWorkspace();location.href='#quote';};

function getLoadRows(){
  return Array.from(document.querySelectorAll('.load-row')).map(row=>({
    name:row.querySelector('[data-sku="name"]').value,
    l:row.querySelector('[data-sku="l"]').value,
    w:row.querySelector('[data-sku="w"]').value,
    h:row.querySelector('[data-sku="h"]').value,
    weight:row.querySelector('[data-sku="weight"]').value,
    qty:row.querySelector('[data-sku="qty"]').value
  }));
}
function addLoadRow(data){
  const row=document.createElement('div');row.className='load-row';
  const value=(key,fallback)=>data&&data[key]!==undefined?data[key]:fallback;
  const fields=[['name',currentLang==='ar'?'الصنف / البضاعة':'SKU / cargo',value('name','Cartons')],['l',currentLang==='ar'?'طول سم':'L cm',value('l',60)],['w',currentLang==='ar'?'عرض سم':'W cm',value('w',40)],['h',currentLang==='ar'?'ارتفاع سم':'H cm',value('h',40)],['weight',currentLang==='ar'?'كجم / وحدة':'kg each',value('weight',18)],['qty',currentLang==='ar'?'العدد':'Qty',value('qty',10)]];
  fields.forEach(([key,label,value])=>{const input=document.createElement('input');input.dataset.sku=key;input.setAttribute('aria-label',label);input.placeholder=label;if(key==='name')input.type='text';else{input.type='number';input.min='0';input.step='any';}input.value=value;input.addEventListener('input',updateLoadPlanner);row.appendChild(input);});
  const remove=document.createElement('button');remove.type='button';remove.textContent='×';remove.setAttribute('aria-label',currentLang==='ar'?'حذف الصنف':'Remove SKU');remove.onclick=()=>{if(document.querySelectorAll('.load-row').length>1){row.remove();updateLoadPlanner();}};row.appendChild(remove);
  document.getElementById('loadRows').appendChild(row);
}
function updateLoadPlanner(){
  const rows=getLoadRows().map(item=>({...item,l:Math.max(0,+item.l||0),w:Math.max(0,+item.w||0),h:Math.max(0,+item.h||0),weight:Math.max(0,+item.weight||0),qty:Math.max(0,+item.qty||0)}));
  const volume=rows.reduce((sum,row)=>sum+row.l*row.w*row.h*row.qty/1e6,0),weight=rows.reduce((sum,row)=>sum+row.weight*row.qty,0);
  const volPct=volume/67.7*100,weightPct=weight/28000*100;
  document.getElementById('volumeBar').style.width=Math.min(100,volPct)+'%';document.getElementById('payloadBar').style.width=Math.min(100,weightPct)+'%';
  document.getElementById('volumePct').textContent=volPct.toFixed(1)+'%';document.getElementById('payloadPct').textContent=weightPct.toFixed(1)+'%';
  const canvas=document.getElementById('loadCanvas'),ctx=canvas.getContext('2d');
  if(!ctx){const message=currentLang==='ar'?'الرسم غير متاح في هذا المتصفح.':'Canvas drawing is unavailable in this browser.';document.getElementById('loadCanvasStatus').textContent=message;console.error(message);return;}
  document.getElementById('loadCanvasStatus').textContent='';
  canvas.setAttribute('aria-label',currentLang==='ar'?'رسم جانبي لتحميل الحاوية':'Container loading side elevation');
  ctx.clearRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#061a2d';ctx.fillRect(0,0,canvas.width,canvas.height);
  const x0=22,y0=20,width=canvas.width-44,height=canvas.height-48,colors=['#1687a6','#ec7e2c','#379773','#8067b1','#c4a138','#be5770'];
  ctx.strokeStyle='#89b6cf';ctx.lineWidth=2;ctx.strokeRect(x0,y0,width,height);ctx.fillStyle='#a9c1d6';ctx.font='12px Arial';ctx.fillText(currentLang==='ar'?'حاوية 40 قدم · منظر جانبي':'40 ft · side elevation',x0+8,y0+16);
  let x=x0+8;
  rows.forEach((row,index)=>{
    if(!row.qty||!row.l||!row.h)return;
    const skuWidth=Math.max(24,Math.min(width-16,width*(row.l*row.w*row.h*row.qty/1e6)/67.7));
    const boxHeight=Math.max(20,Math.min(height-26,height*row.h/240));
    const baseY=y0+height-4,columns=Math.max(1,Math.floor(skuWidth/32)),visible=Math.min(20,row.qty);
    for(let i=0;i<visible;i++){
      const col=i%columns,rowIndex=Math.floor(i/columns),bx=x+col*30,by=baseY-(rowIndex+1)*Math.min(boxHeight,34);
      if(bx>x0+width-14)break;
      ctx.fillStyle=colors[index%colors.length];ctx.fillRect(bx,by,26,Math.min(boxHeight,30));
      ctx.strokeStyle='#d5edf5';ctx.lineWidth=1;ctx.strokeRect(bx,by,26,Math.min(boxHeight,30));
    }
    ctx.fillStyle='#f7fbff';ctx.font='10px Arial';ctx.fillText((row.name||'SKU').slice(0,15),Math.min(x,x0+width-100),y0+height+17);
    x+=skuWidth;
  });
  persistWorkspace();
}
document.getElementById('addSkuRow').onclick=()=>{addLoadRow({});updateLoadPlanner();};
document.getElementById('applyLoadBtn').onclick=()=>{const rows=getLoadRows(),volume=rows.reduce((sum,row)=>sum+(+row.l||0)*(+row.w||0)*(+row.h||0)*(+row.qty||0)/1e6,0),weight=rows.reduce((sum,row)=>sum+(+row.weight||0)*(+row.qty||0),0);document.getElementById('quoteVolume').value=volume.toFixed(2)+' CBM · '+Math.round(weight)+' kg';document.getElementById('quoteDetails').value+=(document.getElementById('quoteDetails').value?'\n':'')+'Container load plan: '+rows.map(row=>(row.name||'SKU')+' × '+row.qty).join(', ');persistWorkspace();location.href='#quote';};

function updateLandedCost(){
  const fob=Math.max(0,+document.getElementById('fobValue').value||0),cif=Math.max(0,+document.getElementById('cifValue').value||0),freight=Math.max(0,+document.getElementById('oceanEstimate').value||0),dutyRate=Math.min(100,Math.max(0,+document.getElementById('dutyRate').value||0))/100,portDays=Math.max(0,+document.getElementById('portDays').value||0),freeDays=Math.max(0,+document.getElementById('freeDays').value||0),destinationCharges=650;
  const demurrage=days=>Math.max(0,portDays-days)*75;
  const landed=value=>{const duty=value*dutyRate,vat=(value+duty)*.14;return value+duty+vat+destinationCharges+demurrage(freeDays);};
  const costs={
    fob:landed(fob+freight),
    cif:landed(cif),
    seven:demurrage(7),eighteen:demurrage(18)
  };
  const max=Math.max(1,costs.fob,costs.cif,costs.seven,costs.eighteen);
  const rows=[[currentLang==='ar'?'تقدير FOB':'FOB estimate',costs.fob,'fob'],[currentLang==='ar'?'تقدير CIF':'CIF estimate',costs.cif,'cif'],[currentLang==='ar'?'مخاطر 7 أيام سماح':'7 free days risk',costs.seven,'risk'],[currentLang==='ar'?'مخاطر 18 يوم سماح':'18 free days risk',costs.eighteen,'risk']];
  document.getElementById('costCompare').innerHTML=rows.map(row=>'<div class="cost-line '+row[2]+'"><span>'+row[0]+'</span><i><b style="width:'+Math.min(100,row[1]/max*100)+'%"></b></i><strong>$'+Math.round(row[1]).toLocaleString()+'</strong></div>').join('');
  const value=costs.cif-costs.fob;
  document.getElementById('costNote').textContent=currentLang==='ar'?'تقدير إرشادي بالدولار: يشمل رسوم وصول افتراضية $650 وضريبة قيمة مضافة 14%، وغرامة افتراضية $75/يوم بعد السماح. الفرق المتوقع ('+(value>0?'زيادة CIF':'وفر CIF')+'): $'+Math.abs(Math.round(value)).toLocaleString()+'. أكد القيمة الجمركية والرسوم الفعلية مع المخلص.':'Illustrative USD estimate: includes assumed $650 destination charges, 14% VAT and $75/day after free time. Estimated CIF '+(value>0?'premium':'saving')+': $'+Math.abs(Math.round(value)).toLocaleString()+'. Confirm customs value and actual charges with your broker.';
  persistWorkspace();
  return costs;
}
['fobValue','cifValue','oceanEstimate','dutyRate','freeDays','portDays'].forEach(id=>document.getElementById(id).addEventListener('input',updateLandedCost));
document.getElementById('applyCostBtn').onclick=()=>{const c=updateLandedCost();document.getElementById('quoteDetails').value+=(document.getElementById('quoteDetails').value?'\n':'')+'FOB vs CIF estimate (USD): FOB $'+Math.round(c.fob)+' / CIF $'+Math.round(c.cif)+', free days '+document.getElementById('freeDays').value;persistWorkspace();location.href='#quote';};

function validatePreflight(){
  const acid=document.getElementById('acidInput').value.trim(),hs=document.getElementById('hsInput').value.trim(),result=document.getElementById('validatorResult'),acidOk=/^\d{19}$/.test(acid),hsOk=/^\d{6,10}$/.test(hs),flags=[];
  if(hsOk){const chapter=Number(hs.slice(0,2));if(chapter>=1&&chapter<=24)flags.push(['NFSA','تحقق من متطلبات سلامة الغذاء']);if(chapter===30)flags.push(['EDA','تحقق من متطلبات هيئة الدواء']);if([61,62,63,64,84,85,87,90].indexOf(chapter)>=0)flags.push(['GOEIC','تحقق من التسجيل/الفحص المطلوب']);}
  const status=currentLang==='ar'?'<strong>فحص التنسيق:</strong> ACID '+(acidOk?'19 رقمًا ✓':'يجب إدخال 19 رقمًا')+' · HS '+(hsOk?'تنسيق مقبول ✓':'أدخل 6 إلى 10 أرقام'):'<strong>Format check:</strong> ACID '+(acidOk?'19 digits ✓':'enter 19 digits')+' · HS '+(hsOk?'format accepted ✓':'enter 6–10 digits');
  const flagHtml=flags.length?'<div class="validator-flags">'+flags.map(flag=>'<span>'+flag[0]+' · '+(currentLang==='ar'?flag[1]:({NFSA:'Verify food-safety controls',EDA:'Verify medicines authority controls',GOEIC:'Verify registration / inspection'}[flag[0]]))+'</span>').join('')+'</div>':'<div class="validator-flags"><span>'+(currentLang==='ar'?'لا توجد إشارة أولية؛ تحقق حسب المنتج':'No initial agency flag; verify by product')+'</span></div>';
  result.innerHTML=status+flagHtml;
  persistWorkspace();
  return{acidOk,hsOk,flags};
}
['acidInput','hsInput'].forEach(id=>document.getElementById(id).addEventListener('input',validatePreflight));
document.getElementById('applyValidatorBtn').onclick=()=>{const result=validatePreflight(),summary='ACID format '+(result.acidOk?'valid':'needs review')+'; HS format '+(result.hsOk?'valid':'needs review')+'; agency prompts '+(result.flags.length?result.flags.map(flag=>flag[0]).join(', '):'none');document.getElementById('quoteDetails').value+=(document.getElementById('quoteDetails').value?'\n':'')+summary+' (indicative only)';persistWorkspace();location.href='#quote';};

function renderIncoterm(anim=false){
  const d=INCOTERMS[activeInco],box=document.getElementById('incoBox');
  box.innerHTML='<h4>'+(currentLang==='ar'?d.tAr:d.tEn)+'</h4><p>'+(currentLang==='ar'?d.dAr:d.dEn)+'</p><div class="inco-split"><div class="inco-role"><small>'+(currentLang==='ar'?'البائع':'SELLER')+'</small><span>'+(currentLang==='ar'?d.sAr:d.sEn)+'</span></div><div class="inco-role"><small>'+(currentLang==='ar'?'المشتري':'BUYER')+'</small><span>'+(currentLang==='ar'?d.bAr:d.bEn)+'</span></div></div>';
  if(anim)triggerSwap(box);
}
document.querySelectorAll('.inco-btn').forEach(b=>b.onclick=()=>{document.querySelectorAll('.inco-btn').forEach(x=>x.classList.remove('active'));b.classList.add('active');activeInco=b.dataset.inco;renderIncoterm(true);});

function renderTmsScreen(){
  const s=activeTmsShipment;
  if(!s)throw new Error('No tracking shipment is selected.');
  document.getElementById('tmsCode').textContent=s.mode+' · '+s.id;document.getElementById('tmsRouteTag').textContent=s.tag;
  document.getElementById('tmsStatusTxt').textContent=currentLang==='ar'?s.stAr:s.stEn;
  document.querySelectorAll('.tms-tab').forEach(t=>t.classList.toggle('active',t.dataset.tab===tmsTab));
  const m=document.getElementById('tmsMainCard');
  if(tmsTab==='map'){
    m.innerHTML='<div class="tms-map-box"><svg viewBox="0 0 420 205" fill="none"><rect width="420" height="205" fill="#d9e8f5"/><path d="M20,16 L185,10 L210,44 L175,66 L130,63 L95,85 L52,82 L32,60 Z" fill="#f3f6f9" stroke="#bfd1e2"/><path d="M48,24 L66,21 L68,44 L46,46 Z" fill="#f3f6f9" stroke="#bfd1e2"/><path d="M25,102 L185,106 L202,158 L170,200 L20,200 Z" fill="#f3f6f9" stroke="#bfd1e2"/><path d="M195,88 L245,78 L310,58 L410,43 L415,150 L345,158 L285,130 L252,156 L212,154 L195,110 Z" fill="#f3f6f9" stroke="#bfd1e2"/><path d="M88,46 Q125,84 182,106" stroke="#ff7900" stroke-width="2.4" stroke-dasharray="5 4"/><path d="M182,106 Q212,128 262,126 T355,102" stroke="#0785f8" stroke-width="2.4" stroke-dasharray="5 4"/><circle cx="88" cy="46" r="8" fill="#0785f8"/><text x="88" y="49" text-anchor="middle" fill="#fff" font-size="9" font-weight="800">1</text><circle cx="182" cy="106" r="9" fill="#ff7900"/><text x="182" y="109" text-anchor="middle" fill="#fff" font-size="9" font-weight="800">2</text><circle cx="262" cy="126" r="8" fill="#0785f8"/><text x="262" y="129" text-anchor="middle" fill="#fff" font-size="9" font-weight="800">3</text><circle cx="355" cy="102" r="8" fill="#16d38a"/><text x="355" y="105" text-anchor="middle" fill="#fff" font-size="9" font-weight="800">4</text></svg><div class="tms-map-top">● '+(currentLang==='ar'?'خريطة المتابعة العالمية':'Bridging Distance · Overview')+'</div><div class="tms-map-cap"><span><b>'+s.id+'</b> · '+s.tag+'</span><span style="color:#18cfff">'+(currentLang==='ar'?s.etaAr:s.etaEn)+'</span></div></div>';
  }else if(tmsTab==='routing'){
    m.innerHTML='<div class="info-grid"><div class="info-cell"><small>'+(currentLang==='ar'?'العميل':'CLIENT')+'</small><strong>'+s.cli+'</strong></div><div class="info-cell"><small>'+(currentLang==='ar'?'الشروط':'INCOTERMS')+'</small><strong>'+s.inc+'</strong></div><div class="info-cell"><small>'+(currentLang==='ar'?'البضاعة':'CARGO')+'</small><strong>'+(currentLang==='ar'?s.cAr:s.cEn)+'</strong></div><div class="info-cell"><small>'+(currentLang==='ar'?'الوصول':'ETA')+'</small><strong style="color:#0566c7">'+(currentLang==='ar'?s.etaAr:s.etaEn)+'</strong></div></div><div style="background:#f4f8fd;border:1px solid #dbe7f3;border-radius:8px;padding:8px;font-size:11px;color:#2b4764"><b>'+(currentLang==='ar'?'الحالة: ':'Status: ')+'</b>'+(currentLang==='ar'?s.stAr:s.stEn)+'</div>';
  }else if(tmsTab==='events'){
    const evs=currentLang==='ar'?s.evAr:s.evEn;
    m.innerHTML='<strong style="display:block;margin-bottom:6px;font-size:11px;color:#0566c7">'+(currentLang==='ar'?'سجل العمليات':'EVENTS LOG')+'</strong>'+evs.map(e=>'<div class="ev-row"><span><i class="ev-dot '+(e[2]===2?'wait':'')+'"></i>'+e[1]+'</span><small style="color:#6d8297;font-weight:700">'+e[0]+'</small></div>').join('');
  }else{
    const docs=currentLang==='ar'?[['مثال تنسيق ACID','تجريبي'],['قائمة مستندات CargoX','معاينة'],['مثال تنبيه 48 ساعة','توضيحي فقط'],['مخاطر الأرضيات','تقدير توضيحي']]:[['ACID format example','Demo only'],['CargoX document checklist','Preview'],['48h alert example','Illustrative only'],['Demurrage risk','Sample estimate']];
    m.innerHTML='<strong style="display:block;margin-bottom:6px;font-size:11px;color:#0566c7">'+(currentLang==='ar'?'الجمارك والتنبيهات':'CUSTOMS & ALERTS')+'</strong>'+docs.map(d=>'<div class="doc-row"><span>'+d[0]+'</span><span class="doc-ok">'+d[1]+'</span></div>').join('');
  }
  const steps=currentLang==='ar'?s.stepsAr:s.stepsEn;
  document.getElementById('tmsRail').innerHTML='<h5>'+(currentLang==='ar'?'خط السير':'ROUTING')+'</h5>'+steps.map(st=>'<div class="r-step '+(st[2]===1?'done':(st[2]===2?'now':''))+'"><b>'+st[0]+'</b><small>'+st[1]+'</small></div>').join('');
  document.getElementById('shipSwitcher').innerHTML=TMS_SHIPMENTS.map((sh,i)=>'<button type="button" class="ship-pill '+(sh.id===s.id?'active':'')+'" data-s="'+i+'">'+sh.id+'</button>').join('');
  document.querySelectorAll('#shipSwitcher .ship-pill').forEach(b=>b.onclick=()=>{tmsShipIdx=+b.dataset.s;activeTmsShipment=TMS_SHIPMENTS[tmsShipIdx];renderTmsScreen();});
}
function renderTmsAcc(){
  const l=document.getElementById('accList');
  l.innerHTML=TMS_FEATURES.map((f,i)=>'<div class="acc-item '+(i===tmsOpenAcc?'open':'')+'"><button type="button" class="acc-btn" data-idx="'+i+'"><span>'+(currentLang==='ar'?f.ar:f.en)+'</span><span class="acc-chev">▾</span></button><div class="acc-body">'+(currentLang==='ar'?f.dAr:f.dEn)+'</div></div>').join('');
  l.querySelectorAll('.acc-btn').forEach(b=>b.onclick=()=>{const i=+b.dataset.idx;tmsOpenAcc=i;tmsTab=TMS_FEATURES[i].tab;tmsAuto=false;updateAutoTmsBtn();renderTmsAcc();renderTmsScreen();});
}
function updateAutoTmsBtn(){const b=document.getElementById('autoToggle');b.classList.toggle('paused',!tmsAuto);b.textContent=tmsAuto?(currentLang==='ar'?'▶ عرض تلقائي':'▶ Auto Demo ON'):(currentLang==='ar'?'⏸ متوقف':'⏸ Paused');}
async function loadTmsById(id){
  const shipment=await window.SLSTrackingProvider.getById(id);
  if(!shipment)return null;
  activeTmsShipment=shipment;
  const idx=TMS_SHIPMENTS.findIndex(item=>item.id===shipment.id);
  if(idx>=0)tmsShipIdx=idx;
  tmsTab='routing';tmsAuto=false;updateAutoTmsBtn();renderTmsScreen();
  return shipment;
}
document.getElementById('autoToggle').onclick=()=>{tmsAuto=!tmsAuto;updateAutoTmsBtn();};
document.querySelectorAll('.tms-tab').forEach(t=>t.onclick=()=>{tmsTab=t.dataset.tab;tmsAuto=false;updateAutoTmsBtn();renderTmsScreen();});
document.getElementById('tmsSearchBtn').onclick=async()=>{
  const input=document.getElementById('tmsSearch'),message=document.getElementById('tmsSearchMessage');
  message.textContent='';message.classList.remove('success');
  try{
    const shipment=await loadTmsById(input.value);
    if(!shipment){message.textContent=currentLang==='ar'?'الرقم غير موجود في بيانات العرض المحلية. جرّب أحد الأرقام التجريبية.':'ID not found in local demo data. Try one of the sample IDs.';return;}
    message.textContent=currentLang==='ar'?'تم العثور على الشحنة في بيانات المعاينة المحلية فقط.':'Found in local preview data only.';message.classList.add('success');
  }catch(error){
    console.error('SLS tracking demo lookup failed.',error);
    message.textContent=currentLang==='ar'?'تعذر تحميل بيانات المعاينة. حاول مرة أخرى.':'Could not load preview data. Please try again.';
  }
};
setInterval(()=>{if(!tmsAuto)return;const nxt=(tmsOrder.indexOf(tmsTab)+1)%tmsOrder.length;tmsTab=tmsOrder[nxt];if(nxt===0){tmsShipIdx=(tmsShipIdx+1)%TMS_SHIPMENTS.length;activeTmsShipment=TMS_SHIPMENTS[tmsShipIdx];}renderTmsScreen();},3300);

function renderFaq(){
  const l=document.getElementById('faqList');
  l.innerHTML=FAQS.map((f,i)=>'<div class="faq-item '+(faqRevealed?'reveal in':'reveal')+(i===0?' open':'')+'" data-search="'+(f.qEn+' '+f.aEn+' '+f.qAr+' '+f.aAr).toLowerCase()+'" style="--d:'+(i*80)+'ms"><button type="button" class="faq-q"><span>'+(currentLang==='ar'?f.qAr:f.qEn)+'</span><span>+</span></button><div class="faq-a">'+(currentLang==='ar'?f.aAr:f.aEn)+'</div></div>').join('');
  l.querySelectorAll('.faq-q').forEach(b=>b.onclick=()=>b.parentElement.classList.toggle('open'));
  if(!faqRevealed)observeReveals(l);
  filterKnowledge(document.getElementById('faqSearch').value);
}
function filterKnowledge(value){
  const query=(value||'').trim().toLowerCase();
  let matches=0;
  document.querySelectorAll('#faqList .faq-item').forEach(item=>{const show=!query||item.dataset.search.indexOf(query)>=0;item.hidden=!show;if(show)matches++;});
  document.querySelectorAll('#guideCards .guide-card').forEach((item,index)=>{const guide=TRADE_GUIDES[index],text=(guide.en+' '+guide.ar+' '+guide.descEn+' '+guide.descAr).toLowerCase(),show=!query||text.indexOf(query)>=0;item.hidden=!show;if(show)matches++;});
  document.getElementById('faqNoResults').hidden=matches>0;
}

document.querySelectorAll('.mode-btn').forEach(b=>b.onclick=()=>{document.querySelectorAll('.mode-btn').forEach(x=>x.classList.remove('active'));b.classList.add('active');activeSlide=+b.dataset.slide;renderHeroSlide(true);});
document.querySelectorAll('.q-tab').forEach(t=>t.onclick=()=>{document.querySelectorAll('.q-tab').forEach(x=>x.classList.remove('active'));document.querySelectorAll('.q-pane').forEach(p=>p.classList.remove('active'));t.classList.add('active');document.getElementById('qpane-'+t.dataset.qtab).classList.add('active');});
document.querySelectorAll('[data-demo]').forEach(b=>b.onclick=()=>{document.getElementById('heroTrackInput').value=b.dataset.demo;document.getElementById('heroTrackBtn').click();});
document.getElementById('heroTrackBtn').onclick=async()=>{
  const v=(document.getElementById('heroTrackInput').value||'SLS-2510007').trim().toUpperCase(),r=document.getElementById('heroTrackResult');
  r.replaceChildren();
  try{
    const shipment=await loadTmsById(v);
    if(!shipment){r.textContent=currentLang==='ar'?'الرقم غير موجود في بيانات العرض المحلية. جرّب SLS-2510007 أو SLS-994120 أو SLS-402881.':'ID not found in local demo data. Try SLS-2510007, SLS-994120, or SLS-402881.';}
    else{
      const id=document.createElement('strong'),eta=document.createElement('span'),link=document.createElement('a');
      id.style.color='var(--cyan)';id.textContent=shipment.id;
      eta.textContent=currentLang==='ar'?shipment.etaAr:shipment.etaEn;
      link.href='#tracking';link.style.color='var(--orange)';link.style.fontWeight='800';link.textContent=currentLang==='ar'?'عرض بالشاشة ↓':'View in System ↓';
      r.append(id,document.createElement('br'),eta,document.createTextNode(' · '),link);
    }
  }catch(error){
    console.error('SLS tracking demo lookup failed.',error);
    r.textContent=currentLang==='ar'?'تعذر تحميل بيانات المعاينة. حاول مرة أخرى.':'Could not load preview data. Please try again.';
  }
  r.classList.add('show');
};
document.getElementById('miniQuoteGo').onclick=()=>{document.getElementById('quoteService').value=document.getElementById('miniService').value;document.getElementById('quoteOrigin').value=document.getElementById('miniOrigin').value;document.getElementById('quoteDest').value=document.getElementById('miniDest').value;persistWorkspace();location.href='#quote';};
document.getElementById('faqSearch').addEventListener('input',event=>filterKnowledge(event.target.value));
document.getElementById('mapOrigin').addEventListener('change',updateRouteDistance);
document.getElementById('mapDestination').addEventListener('change',updateRouteDistance);
document.getElementById('applyRouteBtn').addEventListener('click',applyRouteToQuote);

function getQuickSearchItems(){
  const searchLinks=[['About Us','من نحن','#about'],['Smart Tracking System','نظام التتبع الذكي','#tracking'],['Global Trade Corridors','ممرات التجارة العالمية','#world-map'],['Shipping Calculator','حاسبة الشحن','#tools'],['Request a Quote','طلب عرض سعر','#quote']];
  return [
    ...searchLinks.map(item=>({en:item[0],ar:item[1],href:item[2]})),
    ...SERVICES.map(service=>({en:service.en,ar:service.ar,href:'#services',serviceId:service.id,descEn:(service.descEn+' '+(service.searchEn||'')),descAr:(service.descAr+' '+(service.searchAr||''))})),
    ...TRADE_GUIDES.map(guide=>({en:guide.en,ar:guide.ar,href:guide.href,descEn:guide.descEn,descAr:guide.descAr})),
    ...FAQS.map(faq=>({en:faq.qEn,ar:faq.qAr,href:'#insights',descEn:faq.aEn,descAr:faq.aAr}))
  ];
}
function closeQuickSearch(){
  const dialog=document.getElementById('quickSearch');dialog.classList.remove('open');dialog.setAttribute('aria-hidden','true');
}
function openQuickSearch(){
  const dialog=document.getElementById('quickSearch'),input=document.getElementById('quickSearchInput');
  dialog.classList.add('open');dialog.setAttribute('aria-hidden','false');input.value='';renderQuickSearch('');
  input.focus();
}
function renderQuickSearch(query){
  const list=document.getElementById('quickSearchResults'),term=(query||'').trim().toLowerCase();
  const results=getQuickSearchItems().filter(item=>!term||(item.en+' '+item.ar+' '+(item.descEn||'')+' '+(item.descAr||'')).toLowerCase().includes(term)).slice(0,12);
  list.replaceChildren();
  results.forEach(item=>{
    const link=document.createElement('a');link.href=item.href;link.textContent=currentLang==='ar'?item.ar:item.en;
    link.addEventListener('click',()=>{if(item.serviceId){activeServiceId=item.serviceId;servicesRevealed=true;renderServices(true);}closeQuickSearch();});
    list.appendChild(link);
  });
  if(!results.length){const empty=document.createElement('p');empty.className='quick-search-hint';empty.textContent=currentLang==='ar'?'لا توجد نتائج مطابقة.':'No matching results.';list.appendChild(empty);}
}
document.getElementById('quickSearchInput').addEventListener('input',event=>renderQuickSearch(event.target.value));
document.getElementById('quickSearch').addEventListener('click',event=>{if(event.target.id==='quickSearch')closeQuickSearch();});
document.addEventListener('keydown',event=>{
  if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'){event.preventDefault();openQuickSearch();}
  if(event.key==='Escape')closeQuickSearch();
});

function buildArc(a,b,bend,n){const pts=[],mx=(a[0]+b[0])/2+bend,my=(a[1]+b[1])/2+bend*.4;for(let i=0;i<=n;i++){const t=i/n;pts.push([(1-t)*(1-t)*a[0]+2*(1-t)*t*mx+t*t*b[0],(1-t)*(1-t)*a[1]+2*(1-t)*t*my+t*t*b[1]]);}return pts;}
const PORTS=[
  {id:'alex',en:'Alexandria, EG',ar:'الإسكندرية، مصر',t:'sea',c:[31.2,29.9]},{id:'cai',en:'Cairo Airport (CAI)',ar:'مطار القاهرة (CAI)',t:'air',c:[30.1,31.4]},
  {id:'dxb',en:'Jebel Ali, UAE',ar:'جبل علي، الإمارات',t:'sea',c:[25.0,55.1]},{id:'bom',en:'Mumbai, India',ar:'مومباي، الهند',t:'sea',c:[18.9,72.8]},
  {id:'sin',en:'Singapore Hub',ar:'سنغافورة',t:'sea',c:[1.3,103.8]},{id:'sha',en:'Shanghai, China',ar:'شنغهاي، الصين',t:'sea',c:[31.2,121.5]},
  {id:'rtm',en:'Rotterdam, NL',ar:'روتردام، هولندا',t:'sea',c:[51.9,4.5]},{id:'ham',en:'Hamburg, DE',ar:'هامبورج، ألمانيا',t:'sea',c:[53.5,10.0]},
  {id:'nyc',en:'New York, USA',ar:'نيويورك، أمريكا',t:'sea',c:[40.7,-74.0]},{id:'lax',en:'Los Angeles, USA',ar:'لوس أنجلوس، أمريكا',t:'sea',c:[33.7,-118.3]},
  {id:'ssz',en:'Santos, Brazil',ar:'سانتوس، البرازيل',t:'sea',c:[-24.0,-46.3]},{id:'dur',en:'Durban, S. Africa',ar:'ديربان، أفريقيا',t:'sea',c:[-29.9,31.0]}
];
const FLEET=[
  {id:'gulf',t:'sea',v:'MV Horizon · 40HC',rEn:'Alexandria → Suez → Jebel Ali',rAr:'الإسكندرية ← السويس ← جبل علي',sEn:'18.6 kn',sAr:'18.6 عقدة',cEn:'Machinery',cAr:'معدات',sf:.022,off:.15,p:[[31.2,29.9],[31.5,31.8],[31.2,32.3],[29.8,32.5],[26.2,35],[15.5,41.8],[12.6,43.3],[12.5,46.5],[21.5,59.8],[26.5,56.4],[25,55.1]]},
  {id:'asia',t:'sea',v:'MV Nile Dragon',rEn:'Jebel Ali → Mumbai → Singapore → Shanghai',rAr:'جبل علي ← مومباي ← سنغافورة ← شنغهاي',sEn:'20.4 kn',sAr:'20.4 عقدة',cEn:'Electronics',cAr:'إلكترونيات',sf:.015,off:.42,p:[[25,55.1],[26.5,56.4],[24.5,58.2],[18.9,72.8],[10,75.5],[5.6,80.5],[6,94],[3.5,99.8],[1.3,103.8],[14,113],[22.3,114.2],[31.2,121.5]]},
  {id:'eu',t:'sea',v:'CMA Med Star',rEn:'Alexandria → Gibraltar → Rotterdam → Hamburg',rAr:'الإسكندرية ← جبل طارق ← روتردام ← هامبورج',sEn:'19.1 kn',sAr:'19.1 عقدة',cEn:'Chemicals',cAr:'كيماويات',sf:.017,off:.68,p:[[31.2,29.9],[35.5,18],[36.8,12.2],[36.2,-2.5],[36,-5.6],[37,-9.8],[45,-7.5],[50.3,-1.5],[51.9,4.5],[54,7.8],[53.5,10]]},
  {id:'us',t:'sea',v:'MSC Atlantic · OOG',rEn:'Rotterdam → North Atlantic → New York',rAr:'روتردام ← الأطلسي ← نيويورك',sEn:'21.0 kn',sAr:'21.0 عقدة',cEn:'Project Cargo',cAr:'مشروعات',sf:.016,off:.25,p:[[51.9,4.5],[50.1,-3.5],[49,-15],[46.5,-35],[43,-55],[40.7,-74]]},
  {id:'pan',t:'sea',v:'MV Pacific Gate',rEn:'New York → Panama → Los Angeles',rAr:'نيويورك ← بنما ← لوس أنجلوس',sEn:'19.8 kn',sAr:'19.8 عقدة',cEn:'Americas',cAr:'الأمريكتين',sf:.015,off:.55,p:[[40.7,-74],[23.5,-74],[14,-77.5],[9.3,-79.9],[6.5,-80.5],[11,-91],[22,-111.5],[33.7,-118.3]]},
  {id:'lat',t:'sea',v:'MV Mercosur',rEn:'Gibraltar → South Atlantic → Santos',rAr:'جبل طارق ← سانتوس (البرازيل)',sEn:'18.9 kn',sAr:'18.9 عقدة',cEn:'Reefers',cAr:'مبرد',sf:.014,off:.8,p:[[36,-5.6],[28,-16.5],[15,-24],[0,-32],[-12,-36.5],[-24,-46.3]]},
  {id:'afr',t:'sea',v:'MV Cape Star',rEn:'Jebel Ali → East Africa → Durban',rAr:'جبل علي ← شرق أفريقيا ← ديربان',sEn:'19.3 kn',sAr:'19.3 عقدة',cEn:'Africa Hub',cAr:'أفريقيا',sf:.016,off:.35,p:[[25,55.1],[21.5,59.8],[12.5,52],[-4,39.7],[-12,42.5],[-25,35.5],[-29.9,31]]},
  {id:'air',t:'air',v:'Flight MS-402 / KL',rEn:'Cairo (CAI) ↔ Dubai & Amsterdam',rAr:'القاهرة ↔ دبي وأمستردام',sEn:'850 km/h',sAr:'850 كم/س',cEn:'Air Express',cAr:'جوي سريع',sf:.045,off:.15,p:buildArc([25.2,55.3],[30.1,31.4],2.5,14).concat(buildArc([30.1,31.4],[52.3,4.8],4,18))}
];
let gMap=null,mapResizeObserver=null,pMarks={},fRun=[],selRoute='gulf',following=false,mFilter='all',routeAnimFrame=0,routeMapVisible=false;
function haversineNm(a,b){
  const radians=value=>value*Math.PI/180,lat1=radians(a[0]),lat2=radians(b[0]),dLat=lat2-lat1,dLng=radians(b[1]-a[1]);
  const h=Math.sin(dLat/2)**2+Math.cos(lat1)*Math.cos(lat2)*Math.sin(dLng/2)**2;
  return 3440.065*2*Math.atan2(Math.sqrt(h),Math.sqrt(1-h));
}
function populatePortOptions(){
  ['mapOrigin','mapDestination'].forEach(id=>{
    const select=document.getElementById(id),selected=select.value;
    select.replaceChildren();
    PORTS.forEach(port=>{const option=document.createElement('option');option.value=port.id;option.textContent=currentLang==='ar'?port.ar:port.en;select.appendChild(option);});
    if(selected&&PORTS.some(port=>port.id===selected))select.value=selected;
  });
}
function updateRouteDistance(){
  const origin=PORTS.find(port=>port.id===document.getElementById('mapOrigin').value),destination=PORTS.find(port=>port.id===document.getElementById('mapDestination').value);
  if(!origin||!destination){document.getElementById('routeDistance').textContent='— NM';return;}
  document.getElementById('routeDistance').textContent=Math.round(haversineNm(origin.c,destination.c)).toLocaleString()+' NM';
  persistWorkspace();
}
function applyRouteToQuote(){
  const origin=PORTS.find(port=>port.id===document.getElementById('mapOrigin').value),destination=PORTS.find(port=>port.id===document.getElementById('mapDestination').value);
  if(!origin||!destination){document.getElementById('mapStatus').textContent=currentLang==='ar'?'اختر ميناءي البداية والوصول.':'Select a valid origin and destination port.';return;}
  document.getElementById('quoteOrigin').value=currentLang==='ar'?origin.ar:origin.en;document.getElementById('quoteDest').value=currentLang==='ar'?destination.ar:destination.en;persistWorkspace();location.href='#quote';
}
window.setPortInQuote=(n,o)=>{document.getElementById(o?'quoteOrigin':'quoteDest').value=n;persistWorkspace();location.href='#quote';};
function refreshMapPopups(){
  PORTS.forEach(p=>{const m=pMarks[p.id];if(!m)return;const t=currentLang==='ar'?p.ar:p.en,s=t.replace(/'/g,"\\'");m.setPopupContent('<strong>'+t+'</strong><br><span style="color:#9cc2db;font-size:11px">'+(currentLang==='ar'?'التغطية تؤكد حسب خط السير':'Route availability confirmed per shipment')+'</span><div class="pop-actions"><button type="button" class="pop-btn" onclick="setPortInQuote(\''+s+'\',true)">'+(currentLang==='ar'?'شحن من هنا':'Ship From')+'</button><button type="button" class="pop-btn" onclick="setPortInQuote(\''+s+'\',false)">'+(currentLang==='ar'?'شحن إلى هنا':'Ship To')+'</button></div>');});
  fRun.forEach(f=>{const c=f.t==='sea'?'#ff7900':'#18cfff';f.m.setPopupContent('<strong>'+f.v+'</strong><br>'+(currentLang==='ar'?f.rAr:f.rEn)+'<br><span style="color:'+c+'">'+(currentLang==='ar'?f.sAr:f.sEn)+'</span>');});
}
function renderFleetPanel(){
  const pan=document.getElementById('fleetPanel'),ban=document.getElementById('anyPortBanner'),vis=fRun.filter(f=>mFilter==='all'||f.t===mFilter);
  document.getElementById('activeCount').textContent=currentLang==='ar'?vis.length+' أمثلة':vis.length+' Examples';
  pan.querySelectorAll('.fleet-card').forEach(e=>e.remove());
  vis.forEach(f=>{const b=document.createElement('button');b.type='button';b.className='fleet-card'+(f.id===selRoute?' active':'');b.dataset.id=f.id;b.innerHTML='<div class="fc-top"><strong>'+f.v+'</strong><span class="fc-tag '+f.t+'">'+(f.t==='sea'?(currentLang==='ar'?'بحري':'SEA'):(currentLang==='ar'?'جوي':'AIR'))+'</span></div><div class="fc-route">'+(currentLang==='ar'?f.rAr:f.rEn)+'</div><div class="fc-meta"><span>'+(currentLang==='ar'?f.cAr:f.cEn)+'</span><span>'+(currentLang==='ar'?f.sAr:f.sEn)+'</span></div><div class="prog"><span id="prog-'+f.id+'" style="width:'+Math.round(f.pr*100)+'%"></span></div>';b.onclick=()=>{selectRoute(f.id,true,false);persistWorkspace();};pan.insertBefore(b,ban);});
}
function updateFollowBtn(){const b=document.getElementById('followBtn');b.classList.toggle('following',following);b.textContent=following?(currentLang==='ar'?'📡 جاري التتبع':'📡 Following'):(currentLang==='ar'?'🎯 تتبع السفينة':'🎯 Follow Vessel');}
function selectRoute(id,fly=true,keep=false){
  selRoute=id;if(!keep){following=false;updateFollowBtn();}
  const f=fRun.find(x=>x.id===id);if(!f)return;
  fRun.forEach(x=>{const s=x.id===id;x.b.setStyle({weight:s?3:1.7,opacity:s?.85:.28});x.tr.setStyle({weight:s?4:2.2,opacity:s?1:.4});});
  document.querySelectorAll('.fleet-card').forEach(c=>c.classList.toggle('active',c.dataset.id===id));
  document.getElementById('hudVessel').textContent=f.v+' ('+(currentLang==='ar'?f.sAr:f.sEn)+')';
  if(fly&&gMap)gMap.flyToBounds(f.b.getBounds(),{padding:[40,40],duration:1});
}
(function(){
  if(!window.L){document.getElementById('mapStatus').textContent=currentLang==='ar'?'تعذر تحميل مكتبة الخريطة. تحقق من الاتصال بالإنترنت.':'The map library did not load. Check your internet connection.';return;}
  try{
    gMap=L.map('real-world-map',{scrollWheelZoom:false,minZoom:0,maxZoom:12,worldCopyJump:true}).setView([22,18],2);
    const sat=L.layerGroup([L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',{attribution:'Esri',maxZoom:18}),L.tileLayer('https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',{maxZoom:18,opacity:.85})]).addTo(gMap);
    const dark=L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',{subdomains:'abcd',maxZoom:18,attribution:'CARTO'});
    const atlas=L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',{subdomains:'abcd',maxZoom:18,attribution:'CARTO'});
    const LY={sat,dark,atlas};let cur='sat';
    document.querySelectorAll('#layerSwitcher .map-pill').forEach(b=>b.onclick=()=>{document.querySelectorAll('#layerSwitcher .map-pill').forEach(x=>x.classList.remove('active'));b.classList.add('active');gMap.removeLayer(LY[cur]);cur=b.dataset.layer;LY[cur].addTo(gMap);});
    PORTS.forEach(p=>{pMarks[p.id]=L.marker(p.c,{icon:L.divIcon({className:'',html:'<div class="hub-pin '+p.t+'"></div>',iconSize:[12,12],iconAnchor:[6,6]})}).addTo(gMap).bindPopup('');});
    const sSvg='<svg viewBox="0 0 24 24" width="22" height="22"><path fill="#ff7900" stroke="#fff" stroke-width="1.3" d="M12 2L6 9v10l6 3 6-3V9l-6-7z"/><rect x="9.5" y="10" width="5" height="6" rx="1" fill="#18cfff"/></svg>';
    const pSvg='<svg viewBox="0 0 24 24" width="22" height="22"><path fill="#18cfff" stroke="#02101f" stroke-width="1" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>';
    fRun=FLEET.map(it=>{
      const c=it.t==='sea'?'#ff7900':'#18cfff',b=L.polyline(it.p,{color:c,weight:2,opacity:.5,className:it.t==='sea'?'sea-dash':''}).addTo(gMap),tr=L.polyline([],{color:c,weight:3.5,opacity:.95}).addTo(gMap);
      const m=L.marker(it.p[0],{zIndexOffset:500,icon:L.divIcon({className:'',html:'<div class="vessel-wrap"><div class="vessel-rot">'+(it.t==='sea'?sSvg:pSvg)+'</div></div>',iconSize:[34,34],iconAnchor:[17,17]})}).addTo(gMap).bindPopup('');
      const segs=[];let tot=0;for(let i=0;i<it.p.length-1;i++){const a=it.p[i],d=it.p[i+1],dx=(d[1]-a[1])*Math.cos(((a[0]+d[0])/2)*Math.PI/180),dy=d[0]-a[0],l=Math.hypot(dx,dy);segs.push({a,d,l,ang:Math.atan2(dx,dy)*180/Math.PI,st:tot});tot+=l;}
      return{...it,b,tr,m,segs,tot,pr:it.off,pos:it.p[0]};
    });
    const routePoints=[];FLEET.forEach(route=>route.p.forEach(point=>routePoints.push(point)));
    const routeBounds=L.latLngBounds(routePoints);
    gMap.fitBounds(routeBounds,{padding:[28,28],maxZoom:2});
    const refreshMapSize=()=>gMap.invalidateSize({pan:false,debounceMoveend:true});
    if('ResizeObserver' in window){mapResizeObserver=new ResizeObserver(refreshMapSize);mapResizeObserver.observe(document.getElementById('real-world-map'));}
    else window.addEventListener('resize',refreshMapSize,{passive:true});
    refreshMapPopups();renderFleetPanel();selectRoute('gulf',false,false);
    document.getElementById('followBtn').onclick=()=>{following=!following;updateFollowBtn();if(following){const f=fRun.find(x=>x.id===selRoute);if(f)gMap.flyTo(f.pos,5,{duration:.8});}};
    document.getElementById('resetViewBtn').onclick=()=>{following=false;updateFollowBtn();gMap.flyToBounds(routeBounds,{padding:[28,28],maxZoom:2,duration:1});};
    gMap.on('dragstart',()=>{if(following){following=false;updateFollowBtn();}});
    document.querySelectorAll('#modeFilters .map-pill').forEach(b=>b.onclick=()=>{document.querySelectorAll('#modeFilters .map-pill').forEach(x=>x.classList.remove('active'));b.classList.add('active');mFilter=b.dataset.filter;fRun.forEach(f=>{const sh=mFilter==='all'||f.t===mFilter;[f.b,f.tr,f.m].forEach(l=>{if(sh){if(!gMap.hasLayer(l))l.addTo(gMap);}else if(gMap.hasLayer(l))gMap.removeLayer(l);});});renderFleetPanel();});
    let last=performance.now();
    function tick(now){
      routeAnimFrame=0;if(!routeMapVisible||document.hidden)return;
      const dt=Math.min(.1,(now-last)/1000);last=now;
      fRun.forEach(f=>{
        f.pr=(f.pr+dt*f.sf)%1;const td=f.pr*f.tot,seg=f.segs.find(s=>td<=s.st+s.l)||f.segs[f.segs.length-1],k=seg.l>0?(td-seg.st)/seg.l:0;
        const lat=seg.a[0]+(seg.d[0]-seg.a[0])*k,lng=seg.a[1]+(seg.d[1]-seg.a[1])*k;f.pos=[lat,lng];f.m.setLatLng(f.pos);
        const el=f.m.getElement();if(el){const r=el.querySelector('.vessel-rot');if(r)r.style.transform='rotate('+seg.ang.toFixed(1)+'deg)';}
        const tp=[];for(const s of f.segs){tp.push(s.a);if(s===seg){tp.push(f.pos);break;}}f.tr.setLatLngs(tp);
        const bar=document.getElementById('prog-'+f.id);if(bar)bar.style.width=Math.round(f.pr*100)+'%';
        if(f.id===selRoute){document.getElementById('hudCoord').textContent=lat.toFixed(1)+'°, '+lng.toFixed(1)+'° · '+Math.round(f.pr*100)+'%';if(following)gMap.panTo(f.pos,{animate:false});}
      });
      routeAnimFrame=requestAnimationFrame(tick);
    }
    const startRouteAnimation=()=>{if(routeMapVisible&&!document.hidden&&!routeAnimFrame){last=performance.now();routeAnimFrame=requestAnimationFrame(tick);}};
    if('IntersectionObserver' in window){
      const mapVisibilityObserver=new IntersectionObserver(entries=>{
        routeMapVisible=entries.some(entry=>entry.isIntersecting);
        if(routeMapVisible)startRouteAnimation();
        else if(routeAnimFrame){cancelAnimationFrame(routeAnimFrame);routeAnimFrame=0;}
      },{threshold:.05});
      mapVisibilityObserver.observe(document.getElementById('real-world-map'));
    }else{routeMapVisible=true;startRouteAnimation();}
    document.addEventListener('visibilitychange',()=>{if(document.hidden&&routeAnimFrame){cancelAnimationFrame(routeAnimFrame);routeAnimFrame=0;}else startRouteAnimation();});
    setTimeout(()=>gMap.invalidateSize(),350);
  }catch(error){console.error('The interactive route map could not be initialized.',error);document.getElementById('mapStatus').textContent=currentLang==='ar'?'تعذر تهيئة الخريطة. أعد تحميل الصفحة أو تحقق من الاتصال.':'The route map could not be initialized. Reload the page or check your connection.';}
})();

const GUIDE_COPY={
  en:{
    title:'Your SMART LOGISTICS Guide',subtitle:'Here to help with your shipment',
    greeting:"Hi, I'm your guide from SMART LOGISTICS. Since 2016, we have helped businesses coordinate shipments to and from Egypt. Tell me what you need: shipping, customs, or a quote?",
    topics:{services:'I need to ship',network:'Where can you ship?',customs:'Customs & paperwork',quote:'Help me get a quote'},
    responses:{
      services:"Sure, happy to help. We can coordinate sea, air, or land freight, plus customs, storage, and delivery. Where is your cargo coming from, and where does it need to go?",
      network:"We work with overseas agents to coordinate routes. Before we confirm anything, we check your origin and destination and include the available route in your quote. Which ports are you considering?",
      customs:"Let's make the paperwork clearer. We help review shipment documents and Nafeza or ACID requirements based on your cargo. What are you shipping?",
      quote:"Absolutely. To prepare a useful quote, we'll need the origin, destination, cargo type, weight or size, and preferred shipping method. Use the quote form and our operations team will follow up."
    },
    speak:'🔊 Listen to the guide',stop:'■ Stop voice',quoteLink:'Get a quote →',close:'Close guide',
    unsupported:'Voice playback is unavailable here. You can still read the guide’s replies.',
    playbackError:'I couldn’t start the voice. Check your device volume and try again.',
    speaking:'🔊 Your guide is speaking…'
  },
  ar:{
    title:'مرشد سمارت لوجيستيكس',subtitle:'موجود لمساعدتك في شحنتك',
    greeting:'أهلاً بيك! أنا مرشدك من سمارت لوجيستيكس. من 2016 بنساعد الشركات تنسّق شحناتها من مصر وإليها. قولي محتاج تعرف عن الشحن، ولا التخليص، ولا عرض السعر؟',
    topics:{services:'عايز أشحن بضاعة',network:'بتوصلوا لفين؟',customs:'الجمارك والأوراق',quote:'ساعدني أطلب سعر'},
    responses:{
      services:'أكيد، خليني أساعدك. بننسّق الشحن البحري أو الجوي أو البري، ومعاه التخليص والتخزين والتوصيل. شحنتك جاية منين ورايحة على فين؟',
      network:'بنشتغل مع وكلاء بالخارج علشان ننسّق خطوط السير. قبل ما أأكدلك أي تغطية، بنراجع ميناء الشحن والوصول ونوضحلك المتاح في عرض السعر. أنهي موانئ في بالك؟',
      customs:'خليني أوضحلك الورق المطلوب. بنساعدك تراجع مستندات الشحنة ومتطلبات نافذة وACID حسب نوع البضاعة. إيه نوع البضاعة اللي هتشحنها؟',
      quote:'حاضر، نجهزلك عرض مناسب. هنحتاج بلد وميناء الشحن والوصول، نوع البضاعة، وزنها أو حجمها، وطريقة الشحن لو عارفها. كمّل البيانات في النموذج وفريق العمليات هيتابع طلبك.'
    },
    speak:'🔊 اسمع المرشد',stop:'■ أوقف الصوت',quoteLink:'اطلب عرض سعر ←',close:'إغلاق المرشد',
    unsupported:'الصوت مش متاح في المتصفح ده، بس تقدر تقرأ ردود المرشد.',
    playbackError:'مش قادر أشغّل الصوت. اتأكد من صوت الجهاز وجرب تاني.',
    speaking:'🔊 مرشد سمارت بيتكلم دلوقتي…'
  }
};
let guideTopic='',activeGuideUtterance=null,guideVoices=[];
function guideCurrentText(){const copy=GUIDE_COPY[currentLang];return guideTopic?copy.responses[guideTopic]:copy.greeting;}
function refreshGuideVoices(){
  const voices=window.speechSynthesis.getVoices();
  if(voices.length)guideVoices=voices;
}
function chooseGuideVoice(targetLang){
  refreshGuideVoices();
  const language=targetLang.toLowerCase().split('-')[0];
  const matches=guideVoices.filter(voice=>(voice.lang||'').toLowerCase().startsWith(language));
  const exact=matches.filter(voice=>(voice.lang||'').toLowerCase()===targetLang.toLowerCase());
  const candidates=exact.length?exact:matches;
  const quality=voice=>{
    const label=(voice.name+' '+voice.voiceURI).toLowerCase();
    return (/(natural|neural|online|premium)/i.test(label)?100:0)+(voice.localService===false?20:0)+(voice.default?1:0);
  };
  candidates.sort((a,b)=>quality(b)-quality(a));
  return candidates[0]||null;
}
function guideSpeechText(){
  const text=guideCurrentText();
  if(currentLang==='ar')return text
    .replace(/\bACID\b/gi,'إيه سي آي دي')
    .replace(/\bCargoX\b/gi,'كارجو إكس')
    .replace(/\bFCL\b/gi,'إف سي إل')
    .replace(/\bLCL\b/gi,'إل سي إل')
    .replace(/2016/g,'ألفين وستاشر');
  return text.replace(/\bACID\b/gi,'A C I D').replace(/\bCargoX\b/gi,'Cargo X').replace(/\bB\/L\b/gi,'bill of lading');
}
if('speechSynthesis' in window){
  refreshGuideVoices();
  window.speechSynthesis.addEventListener('voiceschanged',refreshGuideVoices);
}
function renderGuide(){
  const copy=GUIDE_COPY[currentLang],panel=document.getElementById('guidePanel');
  panel.dir=currentLang==='ar'?'rtl':'ltr';
  document.getElementById('guideTitle').textContent=copy.title;
  document.getElementById('guideSubtitle').textContent=copy.subtitle;
  document.getElementById('guideBubble').textContent=guideCurrentText();
  document.querySelectorAll('.guide-topic').forEach(button=>{
    const topic=button.dataset.topic;
    button.textContent=copy.topics[topic];
    button.setAttribute('aria-pressed',String(topic===guideTopic));
  });
  document.getElementById('guideSpeak').textContent=copy.speak;
  document.getElementById('guideStop').textContent=copy.stop;
  document.getElementById('guideQuoteLink').textContent=copy.quoteLink;
  document.getElementById('guideClose').setAttribute('aria-label',copy.close);
}
function setGuideTalking(talking){
  ['guideAvatar','guideLaunch'].forEach(id=>{
    const el=document.getElementById(id);
    el.classList.toggle('talking',talking);
  });
}
function stopGuideVoice(){
  if('speechSynthesis' in window&&(activeGuideUtterance||window.speechSynthesis.speaking||window.speechSynthesis.pending))window.speechSynthesis.cancel();
  activeGuideUtterance=null;
  setGuideTalking(false);
}
function speakGuide(){
  const copy=GUIDE_COPY[currentLang],status=document.getElementById('guideStatus');
  stopGuideVoice();
  if(!('speechSynthesis' in window)||typeof SpeechSynthesisUtterance==='undefined'){
    status.textContent=copy.unsupported;return;
  }
  status.textContent=copy.speaking;
  const utterance=new SpeechSynthesisUtterance(guideSpeechText());
  const targetLang=currentLang==='ar'?'ar-EG':'en-US';
  utterance.voice=chooseGuideVoice(targetLang);
  utterance.lang=utterance.voice&&utterance.voice.lang?utterance.voice.lang:targetLang;
  utterance.rate=currentLang==='ar' ? 0.9 : 0.95;utterance.pitch=1;utterance.volume=1;
  activeGuideUtterance=utterance;
  utterance.onstart=()=>{if(activeGuideUtterance!==utterance)return;setGuideTalking(true);status.textContent=copy.speaking;};
  utterance.onend=()=>{if(activeGuideUtterance!==utterance)return;activeGuideUtterance=null;setGuideTalking(false);status.textContent='';};
  utterance.onerror=event=>{
    if(activeGuideUtterance!==utterance)return;
    activeGuideUtterance=null;
    setGuideTalking(false);
    status.textContent=event.error==='canceled'||event.error==='interrupted'?'':copy.playbackError;
  };
  setGuideTalking(true);
  try{if(window.speechSynthesis.paused)window.speechSynthesis.resume();window.speechSynthesis.speak(utterance);}
  catch(error){activeGuideUtterance=null;setGuideTalking(false);status.textContent=copy.playbackError;}
}
function openGuide(){
  guideTopic='';renderGuide();
  const panel=document.getElementById('guidePanel');
  panel.classList.add('open');panel.setAttribute('aria-hidden','false');
  document.getElementById('guideLaunch').setAttribute('aria-expanded','true');
  document.getElementById('guideStatus').textContent='';
  speakGuide();
}
function closeGuide(returnFocus){
  stopGuideVoice();
  const panel=document.getElementById('guidePanel');
  panel.classList.remove('open');panel.setAttribute('aria-hidden','true');
  document.getElementById('guideLaunch').setAttribute('aria-expanded','false');
  if(returnFocus)document.getElementById('guideLaunch').focus();
}
document.getElementById('guideLaunch').addEventListener('click',()=>{
  if(document.getElementById('guidePanel').classList.contains('open'))closeGuide(false);
  else openGuide();
});
document.querySelector('.nav a[href="#about"]').addEventListener('click',openGuide);
document.getElementById('aboutGuideOpen').addEventListener('click',openGuide);
document.getElementById('guideClose').addEventListener('click',()=>closeGuide(true));
document.getElementById('guideSpeak').addEventListener('click',speakGuide);
document.getElementById('guideStop').addEventListener('click',()=>{stopGuideVoice();document.getElementById('guideStatus').textContent='';});
document.getElementById('guideQuoteLink').addEventListener('click',()=>closeGuide(false));
document.querySelectorAll('.guide-topic').forEach(button=>button.addEventListener('click',()=>{
  guideTopic=button.dataset.topic;renderGuide();document.getElementById('guideStatus').textContent='';speakGuide();
}));
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&document.getElementById('guidePanel').classList.contains('open'))closeGuide(true);
});
renderGuide();

document.getElementById('lang').onclick=()=>{
  currentLang=currentLang==='en'?'ar':'en';document.documentElement.lang=currentLang;document.documentElement.dir=currentLang==='ar'?'rtl':'ltr';document.body.dir=document.documentElement.dir;
  document.querySelectorAll('[data-en]').forEach(el=>{
    const text=el.dataset[currentLang];
    if(el.tagName==='OPTION'){el.textContent=text;return;}
    if(el.querySelector('input,select,textarea')){
      const textNode=Array.from(el.childNodes).find(node=>node.nodeType===Node.TEXT_NODE);
      if(textNode)textNode.textContent=text;
      return;
    }
    el.innerHTML=text;
  });
  document.querySelectorAll('[data-ph-en]').forEach(el=>{el.placeholder=currentLang==='ar'?el.dataset.phAr:el.dataset.phEn;});
  document.getElementById('lang').textContent=currentLang==='ar'?'English':'عربي';
  renderStaticGrids();renderHeroSlide(false);renderServices(false);renderIndustries();renderTradeGuides();updateCalc();updateLoadPlanner();updateLandedCost();validatePreflight();populatePortOptions();updateRouteDistance();renderIncoterm(false);renderFaq();updateAutoTmsBtn();renderTmsAcc();renderTmsScreen();renderPortalDemo();renderFleetPanel();updateFollowBtn();selectRoute(selRoute,false,true);refreshMapPopups();
  const guideOpen=document.getElementById('guidePanel').classList.contains('open');
  stopGuideVoice();renderGuide();
  if(guideOpen)speakGuide();
};

let revObs=null;
function prepareRevealDelays(root){
  if(!root)return;
  const containers=[];
  if(root.matches&&root.matches('[data-stagger]'))containers.push(root);
  if(root.querySelectorAll)Array.prototype.forEach.call(root.querySelectorAll('[data-stagger]'),el=>containers.push(el));
  containers.forEach(container=>{
    const gap=Math.max(0,Number(container.dataset.stagger)||0);
    Array.prototype.forEach.call(container.children,(child,index)=>{
      if(child.classList.contains('reveal')&&!child.style.getPropertyValue('--d'))child.style.setProperty('--d',(index*gap)+'ms');
    });
  });
}
function observeReveals(root){
  if(!root)return;
  prepareRevealDelays(root);
  if(!revObs)return;
  if(root.matches&&root.matches('.reveal:not(.in)'))revObs.observe(root);
  root.querySelectorAll('.reveal:not(.in)').forEach(el=>revObs.observe(el));
}
function initRevealSystem(){
  prepareRevealDelays(document);
  if(!('IntersectionObserver' in window)){document.querySelectorAll('.reveal').forEach(el=>el.classList.add('in'));return;}
  revObs=new IntersectionObserver((entries,obs)=>{
    entries.forEach(en=>{
      if(!en.isIntersecting)return;const el=en.target;el.classList.add('in');
      if(el.closest('#gwRow,#kpiGrid,#painGrid'))staticRevealed=true;if(el.closest('#serviceGrid'))servicesRevealed=true;if(el.closest('#faqList'))faqRevealed=true;
      if(el.querySelector('#real-world-map')&&gMap)setTimeout(()=>gMap.invalidateSize(),350);
      const countGrid=el.closest('#kpiGrid');
      const countDelay=countGrid?Array.prototype.indexOf.call(countGrid.children,el)*220:0;
      el.querySelectorAll('.count-num').forEach(n=>{
        if(n.dataset.counted)return;
        n.dataset.counted='1';
        const t=+n.dataset.target||0;
        setTimeout(()=>{
          const st=performance.now();
          const step=now=>{
            const p=Math.min(1,(now-st)/850),e=1-Math.pow(1-p,3);
            n.textContent=Math.max(1,Math.round(e*t)).toLocaleString('en-US');
            if(p<1)requestAnimationFrame(step);else n.textContent=t.toLocaleString('en-US');
          };
          requestAnimationFrame(step);
        },countDelay);
      });
      obs.unobserve(el);
    });
  },{threshold:.08,rootMargin:'0px 0px -25px 0px'});
  observeReveals(document);
}

function updateActiveNav(){
  const marker=window.scrollY+150,sections=Array.from(document.querySelectorAll('main section[id]')).filter(section=>section.offsetTop<=marker),active=sections.length?sections[sections.length-1].id:'';
  document.querySelectorAll('.nav a[href^="#"]').forEach(link=>{const selected=link.getAttribute('href')==='#'+active;link.classList.toggle('active',selected);if(selected)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});
}
window.addEventListener('scroll',()=>{const h=document.documentElement;document.getElementById('scrollBar').style.width=((window.scrollY/Math.max(1,h.scrollHeight-h.clientHeight))*100)+'%';updateActiveNav();},{passive:true});
window.addEventListener('hashchange',updateActiveNav);
document.getElementById('menu').onclick=()=>document.getElementById('nav').classList.toggle('open');
document.querySelectorAll('.nav a').forEach(a=>a.onclick=()=>document.getElementById('nav').classList.remove('open'));
function openPortal(){document.getElementById('nav').classList.remove('open');const modal=document.getElementById('portalModal');renderPortalDemo();modal.classList.add('open');modal.setAttribute('aria-hidden','false');}
function closePortal(){const modal=document.getElementById('portalModal');modal.classList.remove('open');modal.setAttribute('aria-hidden','true');}
function renderPortalDemo(){
  const list=document.getElementById('portalDemoList');
  if(!list)return;
  list.replaceChildren();
  window.SLSTrackingProvider.list().forEach(shipment=>{
    const button=document.createElement('button'),details=document.createElement('span'),id=document.createElement('strong'),route=document.createElement('small'),status=document.createElement('em');
    button.type='button';button.className='portal-demo-item';
    id.textContent=shipment.id;route.textContent=shipment.tag;status.textContent=currentLang==='ar'?shipment.stAr:shipment.stEn;
    details.append(id,route);button.append(details,status);
    button.addEventListener('click',()=>{
      closePortal();location.hash='tracking';
      loadTmsById(shipment.id).catch(error=>{
        console.error('SLS tracking demo lookup failed.',error);
        document.getElementById('tmsSearchMessage').textContent=currentLang==='ar'?'تعذر تحميل بيانات المعاينة. حاول مرة أخرى.':'Could not load preview data. Please try again.';
      });
    });
    list.appendChild(button);
  });
}
document.getElementById('openPortal').onclick=openPortal;document.getElementById('openPortalMobile').onclick=openPortal;
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=closePortal);
document.getElementById('portalModal').onclick=e=>{if(e.target.id==='portalModal')closePortal();};
document.getElementById('copyEmail').onclick=()=>{navigator.clipboard?.writeText(SITE_CONFIG.email);document.getElementById('copyEmail').textContent=currentLang==='ar'?'تم النسخ ✓':'Copied ✓';setTimeout(()=>document.getElementById('copyEmail').textContent=currentLang==='ar'?'نسخ':'Copy',1500);};

const galleryLightbox=document.getElementById('galleryLightbox');
const galleryShots=Array.from(document.querySelectorAll('.cargo-shot'));
const galleryImage=document.getElementById('galleryLightboxImage');
let activeGalleryIndex=0,galleryTrigger=null;
function showGalleryImage(index){
  if(!galleryShots.length)return;
  activeGalleryIndex=(index+galleryShots.length)%galleryShots.length;
  const shot=galleryShots[activeGalleryIndex],image=shot.querySelector('img'),caption=shot.querySelector('figcaption');
  galleryImage.src=image.currentSrc||image.src;
  galleryImage.alt=currentLang==='ar'?(image.dataset.altAr||image.alt):image.alt;
  document.getElementById('galleryLightboxCaption').textContent=caption.textContent;
  document.getElementById('galleryLightboxCount').textContent=(activeGalleryIndex+1)+' / '+galleryShots.length;
  galleryLightbox.setAttribute('aria-label',currentLang==='ar'?'معاينة صورة الشحنة':'Cargo image preview');
  document.getElementById('galleryLightboxClose').setAttribute('aria-label',currentLang==='ar'?'إغلاق معاينة الصورة':'Close image preview');
  document.getElementById('galleryLightboxPrev').setAttribute('aria-label',currentLang==='ar'?'الصورة السابقة':'Previous image');
  document.getElementById('galleryLightboxNext').setAttribute('aria-label',currentLang==='ar'?'الصورة التالية':'Next image');
}
function openGalleryLightbox(index,trigger){
  galleryTrigger=trigger;showGalleryImage(index);
  galleryLightbox.classList.add('open');galleryLightbox.setAttribute('aria-hidden','false');document.body.classList.add('gallery-open');
  document.getElementById('galleryLightboxClose').focus();
}
function closeGalleryLightbox(){
  if(!galleryLightbox.classList.contains('open'))return;
  galleryLightbox.classList.remove('open');galleryLightbox.setAttribute('aria-hidden','true');document.body.classList.remove('gallery-open');
  galleryImage.removeAttribute('src');galleryImage.alt='';
  if(galleryTrigger&&galleryTrigger.isConnected)galleryTrigger.focus();
  galleryTrigger=null;
}
function moveGalleryImage(step){showGalleryImage(activeGalleryIndex+step);}
galleryShots.forEach((shot,index)=>{
  shot.setAttribute('tabindex','0');
  shot.setAttribute('role','button');
  const open=()=>openGalleryLightbox(index,shot);
  shot.addEventListener('click',open);
  shot.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();open();}});
});
document.getElementById('galleryLightboxClose').addEventListener('click',closeGalleryLightbox);
document.getElementById('galleryLightboxPrev').addEventListener('click',()=>moveGalleryImage(-1));
document.getElementById('galleryLightboxNext').addEventListener('click',()=>moveGalleryImage(1));
galleryLightbox.addEventListener('click',event=>{if(event.target===galleryLightbox)closeGalleryLightbox();});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'){closePortal();closeGalleryLightbox();return;}
  if(!galleryLightbox.classList.contains('open'))return;
  if(event.key==='ArrowRight'){event.preventDefault();moveGalleryImage(1);}
  else if(event.key==='ArrowLeft'){event.preventDefault();moveGalleryImage(-1);}
  else if(event.key==='Tab'){
    const buttons=[document.getElementById('galleryLightboxClose'),document.getElementById('galleryLightboxPrev'),document.getElementById('galleryLightboxNext')];
    if(event.shiftKey&&document.activeElement===buttons[0]){event.preventDefault();buttons[2].focus();}
    else if(!event.shiftKey&&document.activeElement===buttons[2]){event.preventDefault();buttons[0].focus();}
  }
});

let subMode='wa';
document.querySelectorAll('#request button[type="submit"]').forEach(b=>b.addEventListener('click',()=>{subMode=b.dataset.mode||'wa';}));
document.getElementById('request').addEventListener('input',persistWorkspace);
document.getElementById('request').addEventListener('change',persistWorkspace);
document.getElementById('request').onsubmit=e=>{
  e.preventDefault();const f=new FormData(e.target);
  const txt=['Smart Logistics Quote','Name: '+(f.get('name')||'-'),'Company: '+(f.get('company')||'-'),'Email: '+(f.get('email')||'-'),'Phone: '+(f.get('phone')||'-'),'Service: '+(f.get('service')||'-'),'Volume: '+(f.get('volume')||'-'),'Origin: '+(f.get('origin')||'-'),'Dest: '+(f.get('destination')||'-'),'Details: '+(f.get('details')||'-')].join('\n');
  const waUrl='https://wa.me/'+SITE_CONFIG.quoteWhatsapp+'?text='+encodeURIComponent(txt),mailUrl='mailto:'+SITE_CONFIG.email+'?subject=Freight%20Quote&body='+encodeURIComponent(txt),box=document.getElementById('quoteReady');
  box.innerHTML='<p>'+(currentLang==='ar'?'✓ تم تجهيز ملخص التسعيرة:':'✓ Quote summary ready:')+'</p><div class="quote-ready-btns"><a class="btn sm wa" href="'+waUrl+'" target="_blank" rel="noopener">'+(currentLang==='ar'?'فتح واتساب':'Open WhatsApp')+'</a><a class="btn sm blue" href="'+mailUrl+'">'+(currentLang==='ar'?'فتح الإيميل':'Open Email')+'</a><button type="button" class="copy-btn" id="copyQuoteBtn">'+(currentLang==='ar'?'نسخ':'Copy')+'</button></div>';
  box.classList.add('show');document.getElementById('copyQuoteBtn').onclick=()=>{navigator.clipboard?.writeText(txt);};
  if(subMode==='wa')window.open(waUrl,'_blank','noopener');else location.href=mailUrl;
};

let quoteCounterFallback=0;
function nextQuoteNumber(){
  try{
    const next=(Number(localStorage.getItem('sls-quote-counter'))||0)+1;
    localStorage.setItem('sls-quote-counter',String(next));
    return 'SLS-Q-'+String(next).padStart(4,'0');
  }catch(error){showStorageError(error);quoteCounterFallback++;return 'SLS-Q-'+String(quoteCounterFallback).padStart(4,'0');}
}
function buildPrintBrief(){
  const form=document.getElementById('request'),values=new FormData(form),brief=document.getElementById('printQuoteBrief');
  brief.replaceChildren();brief.dir=currentLang==='ar'?'rtl':'ltr';
  const title=document.createElement('h1');title.textContent=SITE_CONFIG.company+' · '+(currentLang==='ar'?'ملخص طلب الشحن':'Freight Quote Brief');brief.appendChild(title);
  const quoteRef=document.createElement('p');quoteRef.textContent=(currentLang==='ar'?'رقم الطلب: ':'Quote reference: ')+document.getElementById('quoteNumber').textContent;brief.appendChild(quoteRef);
  const details=[['Name',values.get('name')],['Company',values.get('company')],['Email',values.get('email')],['Phone / WhatsApp',values.get('phone')],['Service',values.get('service')],['Origin',values.get('origin')],['Destination',values.get('destination')],['Weight / CBM',values.get('volume')],['Shipment details',values.get('details')]];
  const labels=currentLang==='ar'?['الاسم','الشركة','البريد الإلكتروني','الهاتف / واتساب','الخدمة','ميناء الشحن','ميناء الوصول','الوزن / الحجم','تفاصيل الشحنة']:details.map(row=>row[0]);
  const dl=document.createElement('dl');
  details.forEach((row,index)=>{const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=labels[index];dd.textContent=String(row[1]||'—');dl.append(dt,dd);});
  brief.appendChild(dl);
  const foot=document.createElement('p');foot.className='print-foot';foot.textContent=SITE_CONFIG.email+' · '+SITE_CONFIG.phoneDisplay+' · '+SITE_CONFIG.office;brief.appendChild(foot);
}
document.getElementById('printQuoteBtn').addEventListener('click',()=>{
  document.getElementById('quoteNumber').textContent=nextQuoteNumber();persistWorkspace();buildPrintBrief();
  document.body.classList.add('print-quote');window.print();
});
window.addEventListener('afterprint',()=>document.body.classList.remove('print-quote'));

populatePortOptions();
const savedLoadRows=restoreWorkspace();
(savedLoadRows&&savedLoadRows.length?savedLoadRows:[{}]).forEach(addLoadRow);
try{document.getElementById('quoteNumber').textContent='SLS-Q-'+String((Number(localStorage.getItem('sls-quote-counter'))||0)+1).padStart(4,'0');}
catch(error){showStorageError(error);document.getElementById('quoteNumber').textContent='SLS-Q-0001';}
renderStaticGrids();renderHeroSlide(false);renderServices(false);renderIndustries();renderTradeGuides();updateCalc();updateLoadPlanner();updateLandedCost();validatePreflight();updateRouteDistance();renderIncoterm(false);renderTmsAcc();renderTmsScreen();updateAutoTmsBtn();renderFaq();renderFleetPanel();selectRoute(selRoute,false,true);updateActiveNav();initRevealSystem();
