export type ServiceContent = {
  slug: string;
  name: string;
  shortName: string;
  eyebrow: string;
  seoTitle: string;
  seoDescription: string;
  heroTitle: string;
  heroDescription: string;
  introTitle: string;
  intro: string;
  image: string;
  benefits: { title: string; description: string }[];
  suitableFor: string[];
  journey: { title: string; description: string }[];
  aftercare: string[];
  faqs: { question: string; answer: string }[];
  related: string[];
};

export const serviceContent: ServiceContent[] = [
  {
    slug: "dental-implants",
    name: "Dental Implant Treatment",
    shortName: "Dental Implants",
    eyebrow: "A confident way to replace missing teeth",
    seoTitle: "Dental Implants Treatment in Chennai",
    seoDescription: "Looking for dental implants in Chennai? Restore your smile with personalised tooth replacement solutions at RD Dental Care. Book a dental implant consultation today.",
    heroTitle: "Restore what your smile has been missing.",
    heroDescription: "A considered approach to replacing missing teeth, designed around your oral health, bite, bone condition and long-term dental needs.",
    introTitle: "A stable foundation for a natural-looking smile",
    intro: "A dental implant is a small biocompatible fixture placed in the jawbone to support a replacement tooth. Once healing and integration have been assessed, a suitable restoration may be attached. Implants can be considered for replacing one missing tooth, several teeth or supporting selected full-arch solutions. The right approach depends on your bone health, gums, medical history and treatment goals.",
    image: "/images/Dental Implants.webp",
    benefits: [
      { title: "Independent tooth replacement", description: "A single implant may replace a missing tooth without relying on neighbouring teeth for support." },
      { title: "Bite function", description: "A properly planned restoration can help improve chewing function and everyday comfort." },
      { title: "Designed around your mouth", description: "Implant planning considers bone, gum health, spacing, bite and the appearance of your smile." },
      { title: "Long-term maintenance", description: "With suitable care and regular reviews, implant restorations can remain functional for many years." }
    ],
    suitableFor: [
      "Adults with one or more missing teeth",
      "People looking for an alternative to certain removable tooth replacements",
      "Patients with sufficient bone support or who may be suitable for additional preparatory treatment",
      "People whose gum health and general medical condition allow implant treatment"
    ],
    journey: [
      { title: "Consultation and assessment", description: "Your dentist reviews your dental history, missing-tooth area, gums, bite and treatment expectations." },
      { title: "Diagnostic planning", description: "Clinical examination and appropriate imaging help assess bone dimensions and the position of important structures." },
      { title: "Implant placement", description: "If appropriate, the implant is placed using a treatment plan tailored to your clinical findings." },
      { title: "Healing and restoration", description: "After a suitable healing period, the implant is reviewed and a crown or other planned restoration may be fitted." }
    ],
    aftercare: [
      "Follow the cleaning and medication instructions provided by your treating dentist.",
      "Use a soft toothbrush and clean carefully around the implant restoration.",
      "Avoid smoking and follow any temporary food restrictions advised by your clinician.",
      "Attend follow-up appointments and regular professional maintenance visits."
    ],
    faqs: [
      { question: "Are dental implants suitable for everyone?", answer: "Not always. Bone support, gum health, general health, smoking habits and certain medications can affect suitability. A clinical assessment is needed before deciding." },
      { question: "How long does dental implant treatment take?", answer: "The timeline varies. It depends on healing, bone condition, whether preparatory procedures are needed and when the final restoration can safely be fitted." },
      { question: "Is implant placement painful?", answer: "The procedure is generally performed with local anaesthesia. Some discomfort or swelling can occur afterwards; your dentist will explain how to manage it." },
      { question: "How do I care for dental implants?", answer: "Brush twice daily, clean between teeth and around the implant as instructed, and attend regular dental reviews. Implants still require ongoing care." }
    ],
    related: ["root-canal-treatment", "restorative-dentistry", "digital-dentistry"]
  },
  {
    slug: "laser-dentistry",
    name: "Laser Dentistry",
    shortName: "Laser Dentistry",
    eyebrow: "Modern dental care, thoughtfully applied",
    seoTitle: "Laser Dentistry Treatment in Chennai",
    seoDescription: "Explore laser dentistry at RD Dental Care in Chennai. Get personalised dental care using laser technology for suitable procedures. Book a consultation with our team.",
    heroTitle: "A more considered approach to dental treatment.",
    heroDescription: "Dental laser technology can support selected procedures when clinically appropriate. The treatment plan always begins with your diagnosis and dental needs.",
    introTitle: "Where dental laser technology may help",
    intro: "Dental lasers use focused light energy in specific dental applications. Depending on the equipment and clinical indication, lasers may be used in selected soft-tissue procedures, periodontal care and other dental treatments. Not every procedure is suitable for laser treatment, and conventional techniques may still be the better option. Your dentist will explain the recommended method and why it is appropriate for your condition.",
    image: "/images/dental laser.jpg",
    benefits: [
      { title: "Procedure-specific precision", description: "Laser energy can be directed at selected treatment areas when the clinical indication supports its use." },
      { title: "Selected soft-tissue applications", description: "Certain gum and soft-tissue procedures may be performed using appropriate laser systems." },
      { title: "Individualised treatment", description: "The dentist selects laser or conventional techniques based on diagnosis, safety and expected outcome." },
      { title: "Technology with clinical purpose", description: "Equipment is used as part of a treatment plan, not as a substitute for examination or diagnosis." }
    ],
    suitableFor: [
      "Patients whose diagnosed condition has an appropriate laser-based treatment option",
      "People being assessed for selected gum or soft-tissue procedures",
      "Patients who want to understand the role of laser technology in their dental care"
    ],
    journey: [
      { title: "Clinical examination", description: "The dentist identifies the problem and determines whether laser treatment is clinically appropriate." },
      { title: "Treatment explanation", description: "You are informed about the proposed technique, alternatives, expected benefits and limitations." },
      { title: "Procedure", description: "The selected procedure is carried out using the appropriate equipment and clinical precautions." },
      { title: "Review", description: "Healing and treatment response are reviewed, with aftercare instructions provided." }
    ],
    aftercare: [
      "Follow the specific instructions given for the procedure performed.",
      "Keep the treated area clean without disturbing healing tissue.",
      "Use prescribed medication only as directed.",
      "Contact the clinic if you experience unexpected bleeding, increasing swelling or worsening pain."
    ],
    faqs: [
      { question: "Is laser dentistry suitable for every dental problem?", answer: "No. Laser technology has specific applications. Your dentist will recommend it only when it is suitable for your diagnosis and treatment." },
      { question: "Does laser dentistry mean treatment is painless?", answer: "Not necessarily. Comfort depends on the procedure and individual factors. Anaesthesia may still be required." },
      { question: "Can lasers be used for gum treatment?", answer: "Some laser systems are used in selected periodontal and soft-tissue procedures. The appropriate method depends on the condition being treated." },
      { question: "Is laser treatment better than conventional dentistry?", answer: "Neither method is universally better. The best approach is the one that is safe and appropriate for your particular clinical needs." }
    ],
    related: ["dental-implants", "restorative-dentistry", "root-canal-treatment"]
  },
  {
    slug: "digital-dentistry",
    name: "Digital Dentistry",
    shortName: "Digital Dentistry",
    eyebrow: "Technology supporting better-informed care",
    seoTitle: "Digital Dentistry Service in Chennai",
    seoDescription: "Looking for digital dentistry in Chennai? Explore technology-assisted dental planning and personalised treatment options at RD Dental Care. Book your consultation today.",
    heroTitle: "A clearer view of your dental possibilities.",
    heroDescription: "Digital tools can support visualisation, planning and selected treatment workflows, helping your dentist explain the options available to you.",
    introTitle: "Bringing digital tools into treatment planning",
    intro: "Digital dentistry refers to the use of computer-assisted technologies in different stages of dental care. Depending on the clinical requirement and equipment available, digital tools may support imaging, smile analysis, restorative planning and guided workflows. These tools assist the dentist's clinical judgement; they do not replace a complete examination or guarantee a particular result.",
    image: "/images/digital dentistry.jpg",
    benefits: [
      { title: "Visual communication", description: "Digital visualisation can help patients understand certain aspects of their dental condition and proposed care." },
      { title: "Treatment planning support", description: "Digital records and planning tools may assist selected restorative, cosmetic and implant workflows." },
      { title: "A more informed discussion", description: "Your dentist can use available digital information to discuss options and clinical considerations." },
      { title: "Connected workflows", description: "Where suitable, digital processes can support coordination between planning and treatment stages." }
    ],
    suitableFor: [
      "Patients considering selected cosmetic or restorative procedures",
      "People being assessed for digital smile planning",
      "Patients whose implant or restorative treatment may benefit from digital planning",
      "Anyone who would like a clearer explanation of their treatment options"
    ],
    journey: [
      { title: "Understand your goals", description: "Your dentist discusses your concerns, dental history and desired outcome." },
      { title: "Clinical records", description: "Relevant photographs, scans or diagnostic records are collected when required." },
      { title: "Digital planning", description: "Available digital tools are used to support the planning of suitable treatment options." },
      { title: "Clinical review", description: "The dentist reviews the plan with you and explains the next steps, limitations and alternatives." }
    ],
    aftercare: [
      "Follow the aftercare instructions for the actual treatment performed.",
      "Keep copies of any treatment plan or records provided to you.",
      "Attend scheduled reviews so your dentist can assess the clinical outcome.",
      "Discuss any changes in comfort, bite or appearance during follow-up."
    ],
    faqs: [
      { question: "What is digital dentistry?", answer: "It is the use of digital technologies in areas such as dental records, imaging, treatment planning and selected restorative workflows." },
      { question: "Does digital smile design show the exact final result?", answer: "A digital preview is a planning and communication aid. It is not a guarantee of the final clinical result." },
      { question: "Is digital dentistry only for cosmetic treatment?", answer: "No. Digital tools can support different areas of dentistry, including selected restorative and implant planning workflows." },
      { question: "Will I need digital scans for every treatment?", answer: "No. The records required depend on your diagnosis and the treatment being considered." }
    ],
    related: ["cosmetic-dentistry", "dental-implants", "clear-aligners"]
  },
  {
    slug: "root-canal-treatment",
    name: "Root Canal Treatment",
    shortName: "Root Canal",
    eyebrow: "Treat the source. Preserve the tooth where possible.",
    seoTitle: "Root Canal Treatment in Chennai",
    seoDescription: "Need root canal treatment in Chennai? Get your infected tooth assessed at RD Dental Care. Explore personalised treatment options and book your dental consultation today.",
    heroTitle: "Relief begins with understanding the cause.",
    heroDescription: "When the inner tissue of a tooth becomes inflamed or infected, root canal treatment may help manage the problem and preserve the natural tooth.",
    introTitle: "When the inside of a tooth needs attention",
    intro: "Root canal treatment is used when the dental pulp inside a tooth becomes irreversibly inflamed, infected or damaged. The dentist removes the affected tissue, cleans and shapes the root canal system, and seals it with an appropriate material. The tooth may then need a suitable restoration, such as a crown, depending on how much healthy tooth structure remains.",
    image: "/images/root-canal-treatment.webp",
    benefits: [
      { title: "Treats internal infection", description: "The procedure addresses diseased or infected tissue inside the tooth." },
      { title: "May preserve your natural tooth", description: "When the tooth is restorable, root canal treatment may help avoid extraction." },
      { title: "Supports comfortable function", description: "After treatment and suitable restoration, the tooth may return to normal chewing function." },
      { title: "A planned restorative finish", description: "The dentist assesses whether a filling, crown or another restoration is needed." }
    ],
    suitableFor: [
      "People with persistent or spontaneous toothache",
      "Patients with prolonged sensitivity to hot or cold",
      "Teeth affected by deep decay, cracks or dental trauma",
      "Patients with signs of infection around a tooth root"
    ],
    journey: [
      { title: "Diagnosis", description: "The dentist examines the tooth and may recommend X-rays or other tests to assess the pulp and surrounding tissues." },
      { title: "Cleaning the canal", description: "After appropriate anaesthesia, affected pulp tissue is removed and the canal system is cleaned and shaped." },
      { title: "Sealing", description: "The cleaned canal is filled and sealed using suitable dental materials." },
      { title: "Final restoration", description: "The tooth is reviewed and restored to help protect it during everyday use." }
    ],
    aftercare: [
      "Avoid chewing hard foods on the treated tooth until your dentist confirms it is ready.",
      "Complete the recommended restoration and do not leave a temporary filling unattended.",
      "Maintain normal brushing and interdental cleaning.",
      "Arrange a review if pain, swelling or bite discomfort persists or worsens."
    ],
    faqs: [
      { question: "Why might I need root canal treatment?", answer: "It may be recommended when the pulp inside a tooth is irreversibly inflamed, infected or damaged." },
      { question: "Is root canal treatment painful?", answer: "Local anaesthesia is used to manage discomfort during treatment. Some tenderness afterwards can occur and usually needs individual assessment." },
      { question: "Will I need a crown after a root canal?", answer: "Some teeth need a crown or other protective restoration, depending on their position and the amount of remaining tooth structure." },
      { question: "Can a root canal-treated tooth get infected again?", answer: "A treated tooth can develop new problems. Good restoration, oral hygiene and regular dental reviews help monitor it." }
    ],
    related: ["dental-implants", "restorative-dentistry", "laser-dentistry"]
  },
  {
    slug: "clear-aligners",
    name: "Clear Aligners",
    shortName: "Clear Aligners",
    eyebrow: "A discreet approach to teeth alignment",
    seoTitle: "Clear Dental Aligners Treatment in Chennai",
    seoDescription: "Straighten your teeth with clear aligners at RD Dental Care, Chennai. Explore personalised teeth-straightening options with transparent removable trays. Book a consultation today.",
    heroTitle: "A straighter smile, planned around you.",
    heroDescription: "Clear aligners use a sequence of removable trays to move teeth gradually when prescribed and monitored by a qualified dental professional.",
    introTitle: "Understand your options for teeth alignment",
    intro: "Clear aligner treatment uses a series of custom-made transparent trays to guide selected tooth movements. The trays are generally worn for most of the day and changed according to the clinician's instructions. Suitability depends on the type and complexity of tooth movement required, gum health, bite and patient compliance. Some cases may be better managed with fixed braces or a combined approach.",
    image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1400&q=85",
    benefits: [
      { title: "Removable trays", description: "Aligners can be removed for meals and routine brushing and flossing." },
      { title: "Subtle appearance", description: "Transparent trays are designed to be less noticeable than many conventional braces." },
      { title: "Planned tooth movement", description: "Treatment is mapped to a sequence of movements and monitored through clinical reviews." },
      { title: "Everyday oral hygiene", description: "Removability makes it easier to clean teeth, provided the patient follows the wear instructions." }
    ],
    suitableFor: [
      "Patients with selected spacing or crowding concerns",
      "People with certain mild to moderate alignment issues",
      "Patients willing to wear trays for the prescribed number of hours",
      "People whose gum and dental health are suitable for orthodontic treatment"
    ],
    journey: [
      { title: "Orthodontic assessment", description: "Your dentist evaluates tooth positions, bite, gum health and the complexity of the required movement." },
      { title: "Records and planning", description: "Photographs, scans or impressions may be used to plan a suitable aligner sequence." },
      { title: "Tray delivery", description: "You receive your aligners and instructions for wear, cleaning and changing trays." },
      { title: "Progress reviews", description: "Regular appointments help monitor tooth movement and identify when adjustments are needed." }
    ],
    aftercare: [
      "Wear aligners for the daily duration prescribed by your treating clinician.",
      "Remove them before eating or drinking anything other than water, unless instructed otherwise.",
      "Clean trays as directed and store them safely when removed.",
      "Wear retainers after treatment as advised to help maintain the result."
    ],
    faqs: [
      { question: "Are clear aligners suitable for everyone?", answer: "No. Suitability depends on tooth movement, bite, gum health and case complexity. Some patients may need braces or another treatment." },
      { question: "How many hours should I wear my aligners?", answer: "Follow the wear schedule prescribed by your orthodontic clinician. Many treatment plans require near full-time wear." },
      { question: "Can I eat while wearing clear aligners?", answer: "Usually, aligners are removed for meals. Follow your clinician's instructions and clean your teeth before putting them back." },
      { question: "Will I need retainers after aligner treatment?", answer: "Retainers are commonly recommended after orthodontic treatment because teeth can shift over time." }
    ],
    related: ["cosmetic-dentistry", "digital-dentistry", "restorative-dentistry"]
  },
  {
    slug: "veneers",
    name: "Dental Veneers",
    shortName: "Veneers",
    eyebrow: "Refined smile enhancement",
    seoTitle: "Dental Veneers in Chennai | RD Dental Care",
    seoDescription: "Understand dental veneers at RD Dental Care, Chennai, including cosmetic concerns, assessment, preparation, fitting and maintenance.",
    heroTitle: "Small refinements. A considered smile transformation.",
    heroDescription: "Veneers may improve selected concerns involving tooth shape, colour, spacing and visible surface irregularities after a careful assessment.",
    introTitle: "A cosmetic option for selected smile concerns",
    intro: "Dental veneers are thin restorations bonded to the visible front surface of teeth. Depending on the material and case, they may be used to address selected concerns such as discolouration, worn edges, shape differences or minor spacing. Veneers are not suitable for every patient. Tooth health, bite, enamel, gum condition and habits such as grinding must be considered before treatment.",
    image: "/images/dental-veeners.webp",
    benefits: [
      { title: "Appearance-focused correction", description: "Veneers may help address selected visible concerns with tooth colour, shape and proportion." },
      { title: "Individual shade planning", description: "The intended appearance is discussed in relation to your natural teeth and facial features." },
      { title: "A tailored restoration", description: "Material choice and preparation depend on the clinical condition of each tooth." },
      { title: "Smile planning", description: "A broader assessment helps consider how the proposed veneers relate to your bite and gum line." }
    ],
    suitableFor: [
      "Patients with selected visible discolouration",
      "People with worn, uneven or irregularly shaped front teeth",
      "Patients seeking correction of selected minor spacing concerns",
      "People with healthy teeth and gums who understand the maintenance involved"
    ],
    journey: [
      { title: "Smile consultation", description: "Your dentist discusses what you would like to change and examines tooth and gum health." },
      { title: "Design and material discussion", description: "Suitable materials, shade, shape and alternatives are discussed before proceeding." },
      { title: "Preparation and fabrication", description: "If veneers are appropriate, the teeth are prepared as required and restorations are made." },
      { title: "Bonding and review", description: "The veneers are fitted and checked for appearance, comfort and bite." }
    ],
    aftercare: [
      "Brush twice daily and clean between teeth.",
      "Avoid using your teeth to open packaging or bite hard objects.",
      "Discuss a protective night guard if you grind or clench your teeth.",
      "Attend regular reviews to monitor the veneers and surrounding teeth."
    ],
    faqs: [
      { question: "Do veneers look natural?", answer: "Appearance depends on material, shade selection, design and clinical execution. The desired result should be discussed before treatment." },
      { question: "Are veneers permanent?", answer: "Some veneer treatments require irreversible enamel preparation. Your dentist should explain the implications and alternatives before you decide." },
      { question: "Can veneers fix crooked teeth?", answer: "Veneers may address selected minor appearance concerns, but orthodontic treatment may be more appropriate for significant misalignment." },
      { question: "How should I care for veneers?", answer: "Maintain good oral hygiene, avoid damaging habits and attend regular dental check-ups." }
    ],
    related: ["cosmetic-dentistry", "clear-aligners", "restorative-dentistry"]
  },
  {
    slug: "oral-surgery",
    name: "Oral Surgery",
    shortName: "Oral Surgery",
    eyebrow: "Specialist care for complex dental needs",
    seoTitle: "Oral Surgery in Chennai | RD Dental Care",
    seoDescription: "Learn about oral surgery assessment and care at RD Dental Care, Chennai, including common procedures, preparation and recovery guidance.",
    heroTitle: "Careful planning for complex dental concerns.",
    heroDescription: "Oral surgery covers procedures involving the teeth, gums, jaw and surrounding oral structures. Every recommendation begins with a clinical assessment.",
    introTitle: "When a dental concern needs surgical care",
    intro: "Oral surgery includes a range of procedures used to diagnose or treat conditions affecting the mouth, teeth and supporting structures. Depending on the diagnosis, this may include selected tooth extractions, impacted tooth management, minor oral surgical procedures or other specialist interventions. The exact procedure, risks, anaesthesia and recovery expectations must be discussed with your treating clinician.",
    image: "/images/oral-surgery.webp",
    benefits: [
      { title: "Diagnosis-led care", description: "The recommended procedure is based on examination and appropriate diagnostic records." },
      { title: "Clear preparation", description: "You receive guidance about medication, eating, transport and other preparation where relevant." },
      { title: "Individual risk discussion", description: "The clinician explains relevant risks, alternatives and expected recovery." },
      { title: "Follow-up support", description: "Review appointments help monitor healing and address concerns." }
    ],
    suitableFor: [
      "Patients with teeth that may require surgical removal",
      "People with selected impacted tooth concerns",
      "Patients referred for assessment of oral or jaw conditions",
      "People who need a specialist opinion for a complex dental procedure"
    ],
    journey: [
      { title: "Assessment", description: "Your dentist reviews symptoms, medical history, examination findings and relevant imaging." },
      { title: "Procedure planning", description: "The treatment, anaesthesia, alternatives and potential risks are explained." },
      { title: "Surgical care", description: "The planned procedure is performed with appropriate clinical precautions." },
      { title: "Recovery review", description: "You receive aftercare guidance and a follow-up plan based on the procedure." }
    ],
    aftercare: [
      "Follow the written post-operative instructions provided by your clinician.",
      "Take prescribed medication only as directed.",
      "Follow the recommended food, oral hygiene and activity guidance.",
      "Seek prompt advice for uncontrolled bleeding, fever, worsening swelling or severe pain."
    ],
    faqs: [
      { question: "Does every wisdom tooth need surgery?", answer: "No. The decision depends on symptoms, position, pathology, risk to nearby teeth and clinical findings." },
      { question: "Will I be awake during oral surgery?", answer: "The anaesthesia plan depends on the procedure and your health. Your clinician will explain the available options." },
      { question: "How long is recovery after oral surgery?", answer: "Recovery varies according to the procedure, individual health and healing response. You will receive procedure-specific guidance." },
      { question: "What symptoms should I report after surgery?", answer: "Contact your clinician about uncontrolled bleeding, fever, worsening swelling, severe pain or any symptom identified in your post-operative instructions." }
    ],
    related: ["dental-implants", "root-canal-treatment", "laser-dentistry"]
  },
  {
    slug: "orthodontics",
    name: "Orthodontic Treatment",
    shortName: "Orthodontics",
    eyebrow: "Improving tooth alignment and bite",
    seoTitle: "Orthodontic Treatment in Chennai | RD Dental Care",
    seoDescription: "Explore orthodontic treatment at RD Dental Care in Chennai. Learn about braces, bite assessment, treatment planning and retention.",
    heroTitle: "Better alignment begins with the right plan.",
    heroDescription: "Orthodontic treatment aims to improve the position of teeth and, where appropriate, the way upper and lower teeth meet.",
    introTitle: "More than a straighter smile",
    intro: "Orthodontics focuses on diagnosing and correcting irregular tooth positions and certain bite problems. Treatment may involve fixed braces, clear aligners or other appliances depending on the patient's age, dental development and clinical needs. A complete assessment is essential because crowding, spacing and bite concerns vary considerably from person to person.",
    image: "/images/orthodontic braces.jpg",
    benefits: [
      { title: "Tooth alignment", description: "Treatment can address selected crowding, spacing and tooth-position concerns." },
      { title: "Bite assessment", description: "Orthodontic planning considers how the upper and lower teeth meet." },
      { title: "Oral hygiene access", description: "Improved alignment may make some areas easier to clean, alongside good daily hygiene." },
      { title: "Individual treatment choices", description: "Appliance selection depends on diagnosis, complexity and patient needs." }
    ],
    suitableFor: [
      "People with crowded or spaced teeth",
      "Patients with selected bite irregularities",
      "Children and adults who need an orthodontic assessment",
      "Patients prepared to follow appliance and review instructions"
    ],
    journey: [
      { title: "Orthodontic examination", description: "The clinician evaluates tooth positions, bite, jaw relationship and oral health." },
      { title: "Records and diagnosis", description: "Photographs, X-rays, scans or impressions may be taken as required." },
      { title: "Appliance planning", description: "Suitable options, treatment stages, limitations and expected duration are discussed." },
      { title: "Monitoring and retention", description: "Progress is reviewed and retainers are planned to help maintain the result." }
    ],
    aftercare: [
      "Follow appliance-specific cleaning and food instructions.",
      "Attend adjustment and monitoring appointments.",
      "Contact your orthodontic team if an appliance breaks or causes persistent irritation.",
      "Wear retainers as instructed after active treatment."
    ],
    faqs: [
      { question: "Can adults have orthodontic treatment?", answer: "Yes. Adults can be assessed for orthodontic treatment, although suitability depends on gum health, bone support and the type of correction required." },
      { question: "Are braces and aligners equally suitable?", answer: "They treat different types and levels of complexity. The appropriate option depends on the diagnosis and planned tooth movements." },
      { question: "How long does orthodontic treatment take?", answer: "Treatment time varies with the complexity of tooth movement, appliance type and how consistently instructions are followed." },
      { question: "Why are retainers needed?", answer: "Teeth can move after active treatment. Retainers help maintain their new positions when worn as prescribed." }
    ],
    related: ["clear-aligners", "cosmetic-dentistry", "digital-dentistry"]
  },
  {
    slug: "pediatric-dentistry",
    name: "Pediatric Dentistry",
    shortName: "Children's Dentistry",
    eyebrow: "Building healthy habits from the beginning",
    seoTitle: "Children's Dentist in Chennai | RD Dental Care",
    seoDescription: "Explore children's dental care at RD Dental Care, Chennai. Learn about preventive check-ups, developing teeth, oral hygiene and child-friendly dental visits.",
    heroTitle: "Healthy little smiles deserve thoughtful care.",
    heroDescription: "Children's dental care focuses on prevention, monitoring dental development and helping young patients build positive oral-health habits.",
    introTitle: "Care for growing teeth and changing smiles",
    intro: "Pediatric dentistry addresses the oral-health needs of infants, children and adolescents. As children grow, their teeth, jaws and oral hygiene needs change. Regular dental visits can help identify concerns early, support preventive care and give parents practical guidance on brushing, diet and habits. The approach should be adapted to the child's age, comfort and developmental stage.",
    image: "/images/pediatric dentistry.jpg",
    benefits: [
      { title: "Prevention first", description: "Dental visits help assess risk factors and discuss preventive measures." },
      { title: "Monitoring development", description: "The dentist can review primary teeth, permanent tooth eruption and jaw development." },
      { title: "Family guidance", description: "Parents receive practical advice about brushing, diet and oral habits." },
      { title: "Positive dental experiences", description: "Age-appropriate communication can help children become more comfortable with dental visits." }
    ],
    suitableFor: [
      "Infants and toddlers needing an early dental assessment",
      "Children with new or developing teeth",
      "Children with toothache, visible decay or dental injury",
      "Parents seeking advice on brushing, diet or oral habits"
    ],
    journey: [
      { title: "A gentle introduction", description: "The dentist gets to know the child and discusses any concerns with the parent or guardian." },
      { title: "Age-appropriate examination", description: "Teeth, gums and oral development are checked according to the child's comfort and needs." },
      { title: "Prevention and advice", description: "The family receives guidance on hygiene, diet and any recommended preventive care." },
      { title: "Follow-up plan", description: "The dentist advises when the next review or any further treatment is appropriate." }
    ],
    aftercare: [
      "Help children brush twice daily with age-appropriate toothpaste.",
      "Encourage water and balanced meals while limiting frequent sugary snacks and drinks.",
      "Supervise brushing until the child can clean effectively.",
      "Arrange dental reviews and seek advice promptly after a dental injury."
    ],
    faqs: [
      { question: "When should a child first visit the dentist?", answer: "An early dental visit is commonly recommended around the eruption of the first tooth or by the child's first birthday. Ask your dentist for age-appropriate guidance." },
      { question: "Do baby teeth need treatment if they fall out?", answer: "Yes. Primary teeth support eating, speech and space for permanent teeth. Dental problems should be assessed rather than ignored." },
      { question: "How often should children have dental check-ups?", answer: "The interval depends on the child's oral-health risk and the dentist's recommendation." },
      { question: "What should I do if my child injures a tooth?", answer: "Contact a dentist promptly. Dental injuries need timely assessment, even if the child initially seems comfortable." }
    ],
    related: ["orthodontics", "laser-dentistry", "restorative-dentistry"]
  },
  {
    slug: "periodontics",
    name: "Gum Treatment and Periodontics",
    shortName: "Gum Treatment",
    eyebrow: "Healthy gums support a healthy smile",
    seoTitle: "Gum Treatment in Chennai | RD Dental Care",
    seoDescription: "Learn about gum health and periodontal care at RD Dental Care, Chennai. Understand bleeding gums, gum disease assessment, treatment and maintenance.",
    heroTitle: "Give your gums the attention they deserve.",
    heroDescription: "Healthy gums are essential to the support of your teeth. Early assessment can help identify inflammation and periodontal concerns.",
    introTitle: "Looking beyond the visible part of your teeth",
    intro: "Periodontics focuses on the gums and other structures that support the teeth. Plaque-related inflammation can cause gums to become red, swollen or prone to bleeding. In some people, periodontal disease can progress and affect the supporting bone. Treatment depends on the severity and may involve professional cleaning, deeper periodontal therapy, improved home care or specialist procedures.",
    image: "/images/gums treatment.jpg",
    benefits: [
      { title: "Early identification", description: "A periodontal examination helps assess gum inflammation and supporting tissue health." },
      { title: "Personalised care", description: "Treatment is selected according to gum condition, pocket measurements and other clinical findings." },
      { title: "Support for natural teeth", description: "Managing periodontal disease can help protect the tissues that support your teeth." },
      { title: "Ongoing maintenance", description: "Regular professional reviews help monitor gum health over time." }
    ],
    suitableFor: [
      "People with bleeding, swollen or tender gums",
      "Patients with persistent bad breath or gum recession",
      "People with loose teeth or changes in the way teeth fit together",
      "Patients with a history of gum disease who need maintenance"
    ],
    journey: [
      { title: "Gum examination", description: "The dentist reviews gum appearance, bleeding, pocket measurements and supporting structures." },
      { title: "Diagnosis and explanation", description: "Findings are discussed and the stage and extent of the concern are assessed." },
      { title: "Periodontal treatment", description: "The clinician recommends suitable cleaning, therapy or specialist care based on the diagnosis." },
      { title: "Maintenance", description: "A personalised review schedule and home-care plan help maintain the result." }
    ],
    aftercare: [
      "Brush gently twice daily and clean between teeth every day.",
      "Follow the recommended professional cleaning and maintenance schedule.",
      "Avoid tobacco and discuss other risk factors with your dentist.",
      "Report persistent bleeding, swelling, gum recession or tooth mobility."
    ],
    faqs: [
      { question: "Why do my gums bleed when I brush?", answer: "Bleeding can be a sign of gum inflammation, although other causes are possible. A dental examination can identify the reason." },
      { question: "Can gum disease cause tooth loss?", answer: "Advanced periodontal disease can damage the supporting tissues and bone around teeth. Early diagnosis and ongoing care are important." },
      { question: "Can gum disease be reversed?", answer: "Early gum inflammation may improve with professional care and effective home hygiene. More advanced periodontal disease requires ongoing management." },
      { question: "How often should I get professional cleaning?", answer: "The interval depends on your gum health, plaque build-up and periodontal risk. Your dentist will recommend a suitable schedule." }
    ],
    related: ["dental-implants", "laser-dentistry", "restorative-dentistry"]
  },
  {
    slug: "restorative-dentistry",
    name: "Restorative Dentistry",
    shortName: "Restorative Dentistry",
    eyebrow: "Repairing teeth. Supporting everyday function.",
    seoTitle: "Restorative Dentistry in Chennai | RD Dental Care",
    seoDescription: "Discover restorative dentistry at RD Dental Care, Chennai. Learn about repairing damaged teeth, fillings, crowns and restoring dental function.",
    heroTitle: "Bring comfort and function back to your smile.",
    heroDescription: "Restorative dentistry focuses on repairing or replacing damaged teeth while considering strength, function, appearance and long-term oral health.",
    introTitle: "Thoughtful restoration begins with a clear diagnosis",
    intro: "Restorative dentistry includes treatments that repair teeth affected by decay, fracture, wear or previous dental work. Depending on the amount of remaining tooth structure, options may include tooth-coloured fillings, inlays, onlays, crowns or other restorations. The dentist considers the tooth's condition, bite, appearance and expected load before recommending a solution.",
    image: "/images/restorative dentistry.jpg",
    benefits: [
      { title: "Repair damaged teeth", description: "Suitable restorations can rebuild areas affected by decay, wear or fracture." },
      { title: "Support chewing function", description: "Restorative planning considers the way teeth meet and function together." },
      { title: "Material selection", description: "The choice of filling or restoration depends on tooth position, damage and clinical requirements." },
      { title: "Preserve healthy structure", description: "Where possible, treatment aims to manage the problem while retaining sound natural tooth structure." }
    ],
    suitableFor: [
      "Patients with cavities or damaged fillings",
      "People with chipped, cracked or worn teeth",
      "Patients with teeth weakened by extensive decay or previous treatment",
      "People who need a replacement for a failing dental restoration"
    ],
    journey: [
      { title: "Examination", description: "Your dentist checks the tooth, surrounding gums, bite and any existing restoration." },
      { title: "Treatment options", description: "The available restorative choices, material considerations and limitations are explained." },
      { title: "Tooth restoration", description: "The tooth is treated and restored using the selected material or technique." },
      { title: "Bite and maintenance review", description: "The restoration is checked for comfort and function, with maintenance advice provided." }
    ],
    aftercare: [
      "Maintain daily brushing and interdental cleaning.",
      "Avoid biting hard objects or using teeth as tools.",
      "Follow any temporary food restrictions after treatment.",
      "Attend routine reviews so restorations can be checked for wear or damage."
    ],
    faqs: [
      { question: "What is restorative dentistry?", answer: "It is the area of dentistry concerned with repairing or replacing teeth affected by decay, damage, wear or tooth loss." },
      { question: "Are tooth-coloured fillings suitable for every cavity?", answer: "Not always. The size, position and condition of the tooth influence which restoration is most appropriate." },
      { question: "When might I need a dental crown?", answer: "A crown may be recommended when a tooth needs more extensive protection or rebuilding. Your dentist will assess the remaining tooth structure." },
      { question: "How long do dental restorations last?", answer: "Longevity varies with the material, tooth, bite, oral hygiene and habits. Regular reviews help identify problems early." }
    ],
    related: ["root-canal-treatment", "dental-implants", "cosmetic-dentistry"]
  },
  {
    slug: "cosmetic-dentistry",
    name: "Cosmetic Dentistry",
    shortName: "Cosmetic Dentistry",
    eyebrow: "Smile design with balance and intention",
    seoTitle: "Advanced Cosmetic Dentistry in Chennai ",
    seoDescription: "Transform your smile with cosmetic dentistry at RD Dental Care, Chennai. Explore personalised smile design and aesthetic dental treatments. Book your consultation today.",
    heroTitle: "A smile that feels naturally yours.",
    heroDescription: "Cosmetic dentistry brings together appearance and dental function, with treatment options selected around your teeth, bite and personal goals.",
    introTitle: "Aesthetic improvements grounded in oral health",
    intro: "Cosmetic dentistry focuses on improving the appearance of teeth and smiles while considering oral health and function. Depending on your needs, options may include professional whitening, tooth-coloured restorations, reshaping, bonding, veneers or orthodontic treatment. Some concerns may have more than one solution, so a clinical examination helps identify the most conservative suitable option.",
    image: "/images/cosmetic dentistry.webp",
    benefits: [
      { title: "A more balanced appearance", description: "Selected treatments can address concerns involving colour, shape, spacing and visible tooth damage." },
      { title: "Options for different needs", description: "Whitening, bonding, veneers and orthodontic care serve different purposes and are not interchangeable." },
      { title: "Personalised planning", description: "Your dentist considers tooth health, gum line, bite and desired appearance." },
      { title: "Function matters too", description: "A cosmetic plan should consider chewing, tooth structure and long-term maintenance." }
    ],
    suitableFor: [
      "People concerned about tooth discolouration",
      "Patients with chipped, worn or uneven front teeth",
      "People seeking advice about spacing or alignment",
      "Patients who want to understand cosmetic options before making a decision"
    ],
    journey: [
      { title: "Smile consultation", description: "Discuss the features you would like to improve and what a natural-looking result means to you." },
      { title: "Oral health assessment", description: "The dentist checks for decay, gum concerns, bite issues and other conditions that should be addressed first." },
      { title: "Treatment planning", description: "Suitable options, alternatives, limitations, costs and maintenance are discussed." },
      { title: "Treatment and review", description: "The agreed treatment is completed and reviewed for comfort, function and appearance." }
    ],
    aftercare: [
      "Maintain consistent brushing and interdental cleaning.",
      "Follow the specific maintenance advice for whitening, bonding or veneers.",
      "Avoid habits that can chip or wear teeth and restorations.",
      "Attend routine dental reviews to monitor oral health and cosmetic work."
    ],
    faqs: [
      { question: "What treatments come under cosmetic dentistry?", answer: "Depending on the case, options may include whitening, bonding, reshaping, veneers and orthodontic treatment." },
      { question: "Is cosmetic dentistry only about appearance?", answer: "Appearance is a major focus, but a responsible treatment plan also considers oral health, bite and function." },
      { question: "Which cosmetic treatment is right for me?", answer: "It depends on the cause of the concern, tooth condition, gum health and your goals. A dentist can explain suitable options after examination." },
      { question: "Can whitening change the colour of crowns or fillings?", answer: "Whitening products generally affect natural tooth structure, not the colour of existing crowns or fillings. Your dentist can discuss how to manage shade differences." }
    ],
    related: ["veneers", "clear-aligners", "digital-dentistry"]
  }
];

export function getServiceContent(
  slug: string
): ServiceContent | undefined {
  return serviceContent.find(
    (service: ServiceContent) => service.slug === slug
  );
}