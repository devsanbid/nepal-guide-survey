/*
 * Nepal Guide — survey and interview content.
 * Every piece of visitor-facing copy lives here in English and Nepali.
 * Edit the text below to change questions, options or translations.
 */
(function () {
  'use strict';

  const copy = {
    // Page metadata
    'page.index_title': { en: 'Nepal Guide — Passport & Citizen Documents Survey', ne: 'नेपाल गाइड — राहदानी र नागरिक कागजात सर्वेक्षण' },
    'page.index_desc': {
      en: 'Take a free 4-minute survey about the documents Nepali citizens need for passports, citizenship papers and other public services. Anonymous and open to all.',
      ne: 'राहदानी, नागरिकता कागजात र अन्य सार्वजनिक सेवाका लागि नेपाली नागरिकलाई कुन कागजात चाहिन्छ भन्नेबारे ४ मिनेटको निःशुल्क र गोप्य सर्वेक्षण भर्नुहोस्।'
    },
    'page.guide_title': { en: 'Interview Guide — Nepal Guide', ne: 'अन्तर्वार्ता गाइड — नेपाल गाइड' },
    'page.guide_desc': {
      en: 'A friendly, printable interview guide with nine questions, a consent script and note-taking sheets for the Nepal Guide project.',
      ne: 'नेपाल गाइड परियोजनाका लागि नौ प्रश्न, सहमति माग्ने वाक्य र नोट पानासहितको मैत्रीपूर्ण, प्रिन्ट गर्न मिल्ने अन्तर्वार्ता गाइड।'
    },

    // Shared / header / footer
    'a11y.skip': { en: 'Skip to main content', ne: 'मुख्य सामग्रीमा जानुहोस्' },
    'a11y.lang': { en: 'Choose language', ne: 'भाषा छान्नुहोस्' },
    'a11y.home': { en: 'Nepal Guide — home', ne: 'नेपाल गाइड — गृहपृष्ठ' },
    'a11y.primary_nav': { en: 'Primary navigation', ne: 'मुख्य नेभिगेसन' },
    'a11y.footer_nav': { en: 'Footer links', ne: 'फुटर लिंकहरू' },
    'brand.sub': { en: 'Passport & documents survey', ne: 'राहदानी र कागजात सर्वेक्षण' },
    'nav.survey': { en: 'Take the survey', ne: 'सर्वेक्षण भर्नुहोस्' },
    'nav.guide': { en: 'Interview guide', ne: 'अन्तर्वार्ता गाइड' },
    'nav.about': { en: 'About', ne: 'हाम्रोबारे' },
    'nav.cta': { en: 'Start survey', ne: 'सर्वेक्षण सुरु गर्नुहोस्' },
    'footer.tagline': { en: 'Clear answers for every Nepali.', ne: 'हरेक नेपालीका लागि स्पष्ट उत्तर।' },
    'footer.disclaimer': {
      en: 'Nepal Guide is an independent student project and is not affiliated with the Government of Nepal.',
      ne: 'नेपाल गाइड स्वतन्त्र विद्यार्थी परियोजना हो र नेपाल सरकारसँग सम्बन्धित छैन।'
    },
    'footer.survey': { en: 'Survey', ne: 'सर्वेक्षण' },
    'footer.guide': { en: 'Interview guide', ne: 'अन्तर्वार्ता गाइड' },
    'footer.official': { en: 'Official passport website ↗', ne: 'आधिकारिक राहदानी वेबसाइट ↗' },
    'footer.apply': { en: 'Online application portal ↗', ne: 'अनलाइन आवेदन पोर्टल ↗' },
    'footer.explore': { en: 'Explore', ne: 'हेर्नुहोस्' },
    'footer.official_col': { en: 'Official source', ne: 'आधिकारिक स्रोत' },
    'footer.top': { en: 'Back to top ↑', ne: 'माथि जानुहोस् ↑' },
    'footer.source': {
      en: 'Official source: Department of Passports, Government of Nepal.',
      ne: 'आधिकारिक स्रोत: राहदानी विभाग, नेपाल सरकार।'
    },
    'footer.checked': { en: 'Information checked December 2026', ne: 'जानकारी डिसेम्बर २०२६ मा जाँचिएको' },
    'survey.noscript': {
      en: 'The survey needs JavaScript to run. Please enable JavaScript in your browser, or use the interview guide instead.',
      ne: 'सर्वेक्षण चलाउन JavaScript आवश्यक छ। कृपया ब्राउजरमा JavaScript सक्षम गर्नुहोस् वा अन्तर्वार्ता गाइड प्रयोग गर्नुहोस्।'
    },

    // Home hero
    'hero.eyebrow': { en: 'Nepal Guide · Interview & Survey Question Task', ne: 'नेपाल गाइड · अन्तर्वार्ता तथा सर्वेक्षण प्रश्न कार्य' },
    'hero.title': { en: 'Passport & citizen <em>documents</em> survey', ne: 'राहदानी र नागरिक <em>कागजात</em> सर्वेक्षण' },
    'hero.lead': {
      en: 'Every Nepali deserves clear answers. Share what you know — and what you wish was easier — about passports, citizenship papers and other essential documents. Your voice will help shape the Nepal Guide.',
      ne: 'हरेक नेपालीले स्पष्ट उत्तर पाउनुपर्छ। राहदानी, नागरिकता कागजात र अन्य आवश्यक कागजातबारे तपाईंलाई के थाहा छ र के सजिलो भएको भए राम्रो हुन्थ्यो, हामीलाई बताउनुहोस्। तपाईंको आवाजले नेपाल गाइडलाई अझ उपयोगी बनाउनेछ।'
    },
    'hero.cta_primary': { en: 'Start the survey', ne: 'सर्वेक्षण सुरु गर्नुहोस्' },
    'hero.cta_secondary': { en: 'Interview guide', ne: 'अन्तर्वार्ता गाइड' },
    'hero.meta_1': { en: '4 minutes', ne: '४ मिनेट' },
    'hero.meta_2': { en: 'Anonymous', ne: 'गोप्य' },
    'hero.meta_3': { en: '17 quick questions', ne: '१७ छोटा प्रश्न' },
    'hero.meta_4': { en: 'Free', ne: 'निःशुल्क' },
    'hero.note': {
      en: 'Built for a student project · Open to every Nepali at home and abroad',
      ne: 'विद्यार्थी परियोजनाका लागि बनाइएको · स्वदेश तथा विदेशमा रहेका सबै नेपालीका लागि खुला'
    },
    'art.passport_top': { en: 'NEPAL GUIDE', ne: 'NEPAL GUIDE' },
    'art.passport_title': { en: 'Citizen’s handbook', ne: 'नागरिक पुस्तिका' },
    'art.checklist': { en: 'Document checklist', ne: 'कागजात सूची' },
    'art.item1': { en: 'Citizenship certificate', ne: 'नागरिकता प्रमाणपत्र' },
    'art.item2': { en: 'Online pre-enrolment form', ne: 'अनलाइन प्रि-इनरोलमेन्ट फारम' },
    'art.item3': { en: 'Originals + photocopy', ne: 'सक्कल + प्रतिलिपि' },
    'art.item4': { en: 'Appointment & barcode/QR', ne: 'अपोइन्टमेन्ट र बारकोड/QR' },
    'art.stamp': { en: 'Your voice matters', ne: 'तपाईंको आवाज महत्त्वपूर्ण छ' },
    'art.questions_num': { en: '17', ne: '१७' },
    'art.questions_label': { en: 'quick questions', ne: 'छोटा प्रश्न' },
    'art.passport_footer': { en: 'STUDENT PROJECT · 2026', ne: 'विद्यार्थी परियोजना · २०२६' },

    // Value strip
    'values.1.title': { en: 'Anonymous by default', ne: 'सुरुदेखि नै गोप्य' },
    'values.1.body': {
      en: 'No name, phone number or citizenship number is needed to take the survey.',
      ne: 'सर्वेक्षण भर्न नाम, फोन नम्बर वा नागरिकता नम्बर आवश्यक पर्दैन।'
    },
    'values.2.title': { en: 'Built from real voices', ne: 'वास्तविक आवाजबाट बनेको' },
    'values.2.body': {
      en: 'Survey answers plus short one-to-one interviews, shared in plain language.',
      ne: 'सर्वेक्षणका जवाफ र छोटा व्यक्तिगत अन्तर्वार्ता, सरल भाषामा प्रस्तुत।'
    },
    'values.3.title': { en: 'Checked against official sources', ne: 'आधिकारिक स्रोतबाट जाँचिएको' },
    'values.3.body': {
      en: 'Quick facts link back to the Department of Passports, Government of Nepal.',
      ne: 'छोटा जानकारी नेपाल सरकारको राहदानी विभागको आधिकारिक वेबसाइटसँग जोडिएका छन्।'
    },

    // Survey shell
    'survey.eyebrow': { en: 'The survey', ne: 'सर्वेक्षण' },
    'survey.title': { en: 'Share your experience', ne: 'आफ्नो अनुभव बाँड्नुहोस्' },
    'survey.lead': {
      en: 'It takes about 4 minutes. Your progress is saved on this device, so you can come back anytime.',
      ne: 'करिब ४ मिनेट लाग्छ। तपाईंको प्रगति यही उपकरणमा सुरक्षित हुन्छ, त्यसैले पछि फेरि आउन सक्नुहुन्छ।'
    },
    'survey.rail_kicker': { en: 'Your progress', ne: 'तपाईंको प्रगति' },
    'survey.rail_note': {
      en: 'Anonymous. Your draft stays on this device until you submit.',
      ne: 'गोप्य। तपाईं पेश नगरेसम्म मस्यौदा यही उपकरणमा रहन्छ।'
    },
    'survey.step_of': { en: 'Step {current} of {total}', ne: 'चरण {current} / {total}' },
    'survey.optional': { en: 'Optional', ne: 'वैकल्पिक' },
    'survey.select_all': { en: 'Select all that apply', ne: 'लागू हुने सबै छान्नुहोस्' },
    'survey.choose_one': { en: 'Choose one', ne: 'एउटा छान्नुहोस्' },
    'survey.choose_all': { en: 'Choose all that apply', ne: 'लागू हुने सबै छान्नुहोस्' },
    'survey.scale_hint': { en: 'Choose a number from 1 to 5', ne: '१ देखि ५ सम्मको एउटा अङ्क छान्नुहोस्' },
    'survey.ref_required': { en: 'Please choose an answer before continuing.', ne: 'अगाडि बढ्नुअघि एउटा उत्तर छान्नुहोस्।' },
    'survey.ref_multi': { en: 'Please choose at least one option.', ne: 'कम्तीमा एउटा विकल्प छान्नुहोस्।' },
    'survey.ref_text': { en: 'Please fill in this field.', ne: 'कृपया यो क्षेत्र भर्नुहोस्।' },
    'survey.ref_contact': { en: 'Please add a phone number or email address.', ne: 'कृपया फोन नम्बर वा इमेल ठेगाना लेख्नुहोस्।' },
    'survey.ref_contact_valid': { en: 'Please enter a valid phone number (at least 7 digits) or email address.', ne: 'कृपया मान्य फोन नम्बर (कम्तीमा ७ अङ्क) वा इमेल ठेगाना लेख्नुहोस्।' },
    'survey.ref_consent': { en: 'Please tick the box if you are happy to be contacted.', ne: 'सम्पर्क गर्न सहमत हुनुहुन्छ भने बाकस छान्नुहोस्।' },
    'survey.error_summary': { en: 'Please check the highlighted question(s) below.', ne: 'कृपया तल रङ्गीन गरिएका प्रश्न(हरू) जाँच्नुहोस्।' },
    'survey.restored': {
      en: 'Welcome back! We restored the answers you saved earlier on this device.',
      ne: 'फेरि स्वागत छ! हामीले यही उपकरणमा पहिले सुरक्षित गरेका तपाईंका जवाफ पुनः ल्यायौं।'
    },
    'survey.start_fresh': { en: 'Start fresh', ne: 'नयाँबाट सुरु गर्नुहोस्' },
    'survey.draft_saved': { en: 'Draft saved on this device', ne: 'मस्यौदा यही उपकरणमा सुरक्षित भयो' },
    'survey.back': { en: 'Back', ne: 'पछाडि' },
    'survey.next': { en: 'Continue', ne: 'अगाडि बढ्नुहोस्' },
    'survey.review': { en: 'Review my answers before submitting', ne: 'पेश गर्नुअघि मेरा जवाफ हेर्नुहोस्' },
    'survey.review_empty': { en: 'Not answered', ne: 'उत्तर दिइएको छैन' },
    'survey.submit': { en: 'Submit my answers', ne: 'जवाफ पेश गर्नुहोस्' },
    'survey.submitting': { en: 'Sending your answers…', ne: 'तपाईंका जवाफ पठाइँदैछन्…' },
    'survey.submit_note': {
      en: 'By submitting, you agree that your anonymous answers may be used in the Nepal Guide project report. Please do not include citizenship, passport or bank numbers.',
      ne: 'पेश गरेर तपाईं आफ्ना गोप्य जवाफ नेपाल गाइड परियोजनाको प्रतिवेदनमा प्रयोग गर्न सहमत हुनुहुन्छ। कृपया नागरिकता, राहदानी वा बैंक नम्बर नलेख्नुहोस्।'
    },
    'survey.error_title': { en: 'Your answers could not be sent', ne: 'तपाईंका जवाफ पठाउन सकिएन' },
    'survey.error_body': {
      en: 'Please check your internet connection and try again. Your answers are still saved on this device.',
      ne: 'कृपया इन्टरनेट जडान जाँचेर फेरि प्रयास गर्नुहोस्। तपाईंका जवाफ अझै यही उपकरणमा सुरक्षित छन्।'
    },
    'survey.error_title_activation': { en: 'The survey inbox is almost ready', ne: 'सर्वेक्षणको इनबक्स प्रायः तयार भयो' },
    'survey.error_body_activation': {
      en: 'The project inbox is waiting for a one-time activation, so your answers were not delivered yet. Please try again in a few minutes — everything is still saved on this device.',
      ne: 'परियोजनाको इमेल इनबक्स एक पटक सक्रिय हुन बाँकी छ, त्यसैले तपाईंका जवाफ अझै पुगेका छैनन्। कृपया केही मिनेटमा फेरि प्रयास गर्नुहोस् — सबै जवाफ यही उपकरणमा सुरक्षित छन्।'
    },
    'survey.retry': { en: 'Try sending again', ne: 'फेरि पठाउने प्रयास गर्नुहोस्' },
    'survey.copy_answers': { en: 'Copy my answers', ne: 'मेरा जवाफ कपी गर्नुहोस्' },
    'survey.backup_hint': {
      en: 'If it still fails, copy your answers and send them to the project team.',
      ne: 'अझै पठाउन सकिएन भने आफ्ना जवाफ कपी गरेर परियोजना टोलीलाई पठाउनुहोस्।'
    },
    'survey.copied': { en: 'Copied!', ne: 'कपी भयो!' },
    'survey.chars_left': { en: '{count} characters left', ne: '{count} अक्षर बाँकी' },
    'survey.required_mark': { en: 'Required', ne: 'अनिवार्य' },

    // Thank-you state
    'thanks.eyebrow': { en: 'Response recorded', ne: 'जवाफ प्राप्त भयो' },
    'thanks.title': { en: 'Dhanyabad! Your voice is part of the guide.', ne: 'धन्यवाद! तपाईंको आवाज पनि गाइडको हिस्सा बन्यो।' },
    'thanks.body': {
      en: 'Your answers have been sent to the Nepal Guide project team. They will help us show where passport and document services can be clearer and kinder.',
      ne: 'तपाईंका जवाफ नेपाल गाइड परियोजना टोलीलाई पठाइएका छन्। राहदानी र कागजात सेवा कहाँ अझ स्पष्ट र सहज बनाउन सकिन्छ भनेर देखाउन यसले मद्दत गर्नेछ।'
    },
    'thanks.ref_label': { en: 'Your response ID', ne: 'तपाईंको जवाफ नम्बर' },
    'thanks.interview_note': {
      en: 'You offered to join a short interview. The project team will contact you soon.',
      ne: 'तपाईंले छोटो अन्तर्वार्तामा सहभागी हुन इच्छा देखाउनुभयो। परियोजना टोलीले छिट्टै सम्पर्क गर्नेछ।'
    },
    'thanks.share_title': { en: 'Know someone who should add their voice?', ne: 'आफ्नो आवाज थप्नुपर्ने कोही छन्?' },
    'thanks.share_body': {
      en: 'Share the survey with friends, family or your class group.',
      ne: 'साथी, परिवार वा कक्षा समूहमा सर्वेक्षण साझा गर्नुहोस्।'
    },
    'thanks.whatsapp': { en: 'Share on WhatsApp', ne: 'WhatsApp मा साझा गर्नुहोस्' },
    'thanks.copy_link': { en: 'Copy survey link', ne: 'सर्वेक्षण लिंक कपी गर्नुहोस्' },
    'thanks.link_copied': { en: 'Link copied!', ne: 'लिंक कपी भयो!' },
    'thanks.download': { en: 'Download my answers', ne: 'मेरा जवाफ डाउनलोड गर्नुहोस्' },
    'thanks.another': { en: 'Submit another response', ne: 'अर्को जवाफ पेश गर्नुहोस्' },
    'thanks.whatsapp_text': {
      en: 'I just shared my views in the Nepal Guide — Passport & Citizen Documents Survey. It takes 4 minutes and is anonymous. Add your voice:',
      ne: 'मैले भर्खरै नेपाल गाइड — राहदानी र नागरिक कागजात सर्वेक्षणमा आफ्नो विचार राखें। ४ मिनेट लाग्छ र पूर्ण गोप्य छ। तपाईं पनि आफ्नो आवाज थप्नुहोस्:'
    },

    // Quick facts
    'facts.eyebrow': { en: 'Quick facts', ne: 'छोटो जानकारी' },
    'facts.title': { en: 'Passport basics in plain language', ne: 'सरल भाषामा राहदानीको आधारभूत कुरा' },
    'facts.lead': {
      en: 'A short summary from the official Department of Passports website. This is a student guide, not a government page.',
      ne: 'राहदानी विभागको आधिकारिक वेबसाइटबाट छोटो सार। यो विद्यार्थी गाइड हो, सरकारी पृष्ठ होइन।'
    },
    'facts.1.title': { en: 'Start online', ne: 'अनलाइनबाट सुरु गर्नुहोस्' },
    'facts.1.body': {
      en: 'Fill the pre-enrolment form at online.nepalpassport.gov.np, choose an enrolment centre and appointment, then save the PDF with its barcode and QR code. A screenshot is not accepted.',
      ne: 'online.nepalpassport.gov.np मा प्रि-इनरोलमेन्ट फारम भर्नुहोस्, दर्ता केन्द्र र अपोइन्टमेन्ट छान्नुहोस्, त्यसपछि बारकोड र QR सहितको PDF सुरक्षित गर्नुहोस्। स्क्रिनसट मान्य हुँदैन।'
    },
    'facts.2.title': { en: 'Bring the right originals', ne: 'सही सक्कल कागजात लैजानुहोस्' },
    'facts.2.body': {
      en: 'Visit your chosen centre with the form and original documents. New applicants generally upload the citizenship certificate; renewals also use the previous passport. Extra papers may apply if your address or name changed, or for children.',
      ne: 'फारम र सक्कल कागजातसहित छानेको केन्द्रमा जानुहोस्। नयाँ आवेदकले सामान्यतः नागरिकता प्रमाणपत्र अपलोड गर्छन्; नवीकरणमा पुरानो राहदानी पनि चाहिन्छ। ठेगाना वा नाम परिवर्तन भएको वा बालबालिकाको हकमा थप कागजात चाहिन सक्छ।'
    },
    'facts.3.title': { en: 'Check before you go', ne: 'जानुअघि पक्का गर्नुहोस्' },
    'facts.3.body': {
      en: 'Fees, required documents and appointment rules can change. Confirm at nepalpassport.gov.np or call the Department of Passports hotline on +977-1-5970330.',
      ne: 'शुल्क, आवश्यक कागजात र अपोइन्टमेन्टका नियम परिवर्तन हुन सक्छन्। nepalpassport.gov.np मा पक्का गर्नुहोस् वा राहदानी विभागको हटलाइन +977-1-5970330 मा फोन गर्नुहोस्।'
    },
    'facts.phone_label': { en: 'Department of Passports hotline', ne: 'राहदानी विभागको हटलाइन' },
    'facts.source': {
      en: 'Source: Department of Passports, Government of Nepal (checked December 2026).',
      ne: 'स्रोत: राहदानी विभाग, नेपाल सरकार (डिसेम्बर २०२६ मा जाँचिएको)।'
    },
    'facts.1.link': { en: 'Open the application portal ↗', ne: 'आवेदन पोर्टल खोल्नुहोस् ↗' },
    'facts.2.link': { en: 'Official document list ↗', ne: 'आधिकारिक कागजात सूची ↗' },
    'facts.link': { en: 'Visit the official website ↗', ne: 'आधिकारिक वेबसाइट हेर्नुहोस् ↗' },

    // About
    'about.eyebrow': { en: 'About the project', ne: 'परियोजनाबारे' },
    'about.title': { en: 'Why we are asking', ne: 'हामी किन सोध्दैछौं' },
    'about.body': {
      en: 'Nepal Guide is a student project about the papers Nepali citizens need — starting with passports and moving through citizenship, national ID, registration and more. We combine a short public survey with one-to-one interviews so the guide reflects real experiences, not just official rules.',
      ne: 'नेपाल गाइड नेपाली नागरिकलाई आवश्यक पर्ने कागजातबारे विद्यार्थी परियोजना हो — राहदानीबाट सुरु गरेर नागरिकता, राष्ट्रिय परिचयपत्र, दर्ता र अन्य विषयसम्म। हामी छोटो सार्वजनिक सर्वेक्षण र व्यक्तिगत अन्तर्वार्ता जोडेर गाइड तयार पार्दैछौं, ताकि त्यसमा सरकारी नियम मात्र होइन, मानिसका वास्तविक अनुभव पनि झल्कियोस्।'
    },
    'about.1.title': { en: 'Who can take part?', ne: 'कसले भाग लिन सक्छ?' },
    'about.1.body': {
      en: 'Anyone aged 16 or above, living in Nepal or abroad. Nepali citizens and non-citizens who have used these services are both welcome.',
      ne: 'नेपाल वा विदेशमा बस्ने १६ वर्ष वा माथिका जो कोही। नेपाली नागरिक र यी सेवा प्रयोग गरेका अन्य व्यक्ति दुवै सहभागी हुन सक्नुहुन्छ।'
    },
    'about.2.title': { en: 'Is it anonymous?', ne: 'के यो गोप्य छ?' },
    'about.2.body': {
      en: 'Yes. The survey does not ask for your name, phone number or ID numbers. Only if you volunteer for an interview do we ask for contact details.',
      ne: 'हो। सर्वेक्षणमा तपाईंको नाम, फोन नम्बर वा परिचयपत्र नम्बर सोधिँदैन। अन्तर्वार्ताका लागि स्वेच्छाले तयार हुनुभएमा मात्र सम्पर्क विवरण सोधिन्छ।'
    },
    'about.3.title': { en: 'How will answers be used?', ne: 'जवाफको प्रयोग कसरी हुन्छ?' },
    'about.3.body': {
      en: 'Answers are sent through FormSubmit to the project team and used only to understand common problems and write recommendations for the project report. They are never sold.',
      ne: 'जवाफहरू FormSubmit मार्फत परियोजना टोलीलाई पठाइन्छ र साझा समस्या बुझ्न तथा प्रतिवेदनका लागि सिफारिस लेख्न मात्र प्रयोग गरिन्छ। जवाफ कहिल्यै बेचिँदैन।'
    },
    'about.4.title': { en: 'Is this an official form?', ne: 'के यो आधिकारिक फारम हो?' },
    'about.4.body': {
      en: 'No. This is a student project. For applications, fees or legal rules, always use the Department of Passports website or visit an official office.',
      ne: 'होइन। यो विद्यार्थी परियोजना हो। आवेदन, शुल्क वा कानुनी नियमका लागि सधैं राहदानी विभागको वेबसाइट हेर्नुहोस् वा आधिकारिक कार्यालयमा जानुहोस्।'
    },
    'about.guide_cta': { en: 'Read the interview guide', ne: 'अन्तर्वार्ता गाइड हेर्नुहोस्' },

    // Interview guide page
    'guide.eyebrow': { en: 'Interview guide · Nepal Guide project', ne: 'अन्तर्वार्ता गाइड · नेपाल गाइड परियोजना' },
    'guide.title': { en: 'Ten minutes. One <em>real</em> story.', ne: 'दस मिनेट। एउटा <em>वास्तविक</em> अनुभव।' },
    'guide.lead': {
      en: 'A simple, friendly script for interviewing Nepali citizens about passports, citizenship papers and other documents. Use it for the interview part of your Interview & Survey Question Task.',
      ne: 'राहदानी, नागरिकता कागजात र अन्य कागजातबारे नेपाली नागरिकसँग अन्तर्वार्ता लिने सरल र मैत्रीपूर्ण ढाँचा। अन्तर्वार्ता तथा सर्वेक्षण प्रश्न कार्यको अन्तर्वार्ता भागका लागि प्रयोग गर्नुहोस्।'
    },
    'guide.meta_1': { en: '10–15 minutes', ne: '१०–१५ मिनेट' },
    'guide.meta_2': { en: 'One person at a time', ne: 'एक पटकमा एक जना' },
    'guide.meta_3': { en: 'Ask before recording', ne: 'रेकर्ड गर्नुअघि अनुमति लिनुहोस्' },
    'guide.print': { en: 'Print this guide', ne: 'यो गाइड प्रिन्ट गर्नुहोस्' },
    'guide.survey_cta': { en: 'Open the online survey', ne: 'अनलाइन सर्वेक्षण खोल्नुहोस्' },
    'guide.before_eyebrow': { en: 'Before you start', ne: 'सुरु गर्नुअघि' },
    'guide.before_title': { en: 'Four small habits that make an interview better', ne: 'अन्तर्वार्ता राम्रो बनाउने चार साना बानी' },
    'guide.tip.1.title': { en: 'Ask permission first', ne: 'पहिले अनुमति लिनुहोस्' },
    'guide.tip.1.body': {
      en: 'Introduce yourself and the project. Explain that the interview is voluntary, that you will not write their ID numbers, and ask if you may take notes.',
      ne: 'आफ्नो र परियोजनाको परिचय दिनुहोस्। अन्तर्वार्ता स्वेच्छिक हो, तपाईंले परिचयपत्र नम्बर लेख्नुहुन्न भन्ने बताउनुहोस् र नोट लेख्न अनुमति माग्नुहोस्।'
    },
    'guide.tip.2.title': { en: 'Choose a comfortable place', ne: 'सहज ठाउँ छान्नुहोस्' },
    'guide.tip.2.body': {
      en: 'A home, workplace, tea shop or phone call — wherever the person feels relaxed. Keep it to 10–15 minutes and let them choose the language.',
      ne: 'घर, कार्यस्थल, चिया पसल वा फोन कल — जहाँ उहाँ सहज महसुस गर्नुहुन्छ। १०–१५ मिनेटभित्र राख्नुहोस् र भाषा उहाँलाई छान्न दिनुहोस्।'
    },
    'guide.tip.3.title': { en: 'Ask, then pause', ne: 'सोध्नुहोस्, अनि पर्खनुहोस्' },
    'guide.tip.3.body': {
      en: 'Do not suggest the answer. Follow up with “Why?” or “Can you give an example?” and let silence do some of the work.',
      ne: 'उत्तर आफैं नसुझाउनुहोस्। “किन?” वा “उदाहरण दिन सक्नुहुन्छ?” भनेर थप सोध्नुहोस् र केही बेर चुप बस्नुहोस्।'
    },
    'guide.tip.4.title': { en: 'Collect only what you need', ne: 'आवश्यक कुरा मात्र लेख्नुहोस्' },
    'guide.tip.4.body': {
      en: 'Use a code such as P01, not the person’s full name, in your notes. Delete recordings once your report is finished.',
      ne: 'नोटमा पूरा नामको साटो P01 जस्तो सङ्केत लेख्नुहोस्। प्रतिवेदन सकिएपछि रेकर्डिङ मेटाउनुहोस्।'
    },
    'guide.script_eyebrow': { en: 'Copy-ready consent script', ne: 'सहमति माग्ने तयार वाक्य' },
    'guide.script_title': { en: 'Say this before you begin', ne: 'सुरु गर्नुअघि यसो भन्नुहोस्' },
    'guide.script_en_label': { en: 'English', ne: 'English' },
    'guide.script_ne_label': { en: 'नेपाली', ne: 'नेपाली' },
    // The two script cards always show the English and Nepali versions,
    // whichever language the page is displayed in.
    'guide.script_en': {
      en: '“Namaste, my name is ______. I am a student working on the Nepal Guide project. We are learning what documents Nepali citizens need for passports and other services, and where people face problems. May I ask you a few questions for about 10 minutes? You can skip any question or stop at any time. I will not write your citizenship or passport number. Is it okay if I take notes? [If recording: Is it okay if I record our conversation only for my notes?] Thank you.”',
      ne: '“Namaste, my name is ______. I am a student working on the Nepal Guide project. We are learning what documents Nepali citizens need for passports and other services, and where people face problems. May I ask you a few questions for about 10 minutes? You can skip any question or stop at any time. I will not write your citizenship or passport number. Is it okay if I take notes? [If recording: Is it okay if I record our conversation only for my notes?] Thank you.”'
    },
    'guide.script_ne': {
      en: '“नमस्ते, मेरो नाम ______ हो। म नेपाल गाइड परियोजनामा काम गर्दैछु। नेपाली नागरिकलाई राहदानी र अन्य सेवाका लागि कुन कागजात चाहिन्छ र कहाँ समस्या हुन्छ भनेर हामी बुझ्दैछौं। के म तपाईंलाई करिब १० मिनेटका लागि केही प्रश्न सोध्न सक्छु? तपाईं कुनै पनि प्रश्न छोड्न वा कुनै पनि बेला रोक्न सक्नुहुन्छ। म तपाईंको नागरिकता वा राहदानी नम्बर लेख्दिनँ। के म नोट लेख्न सक्छु? [रेकर्ड गर्ने भए: के म यो कुराकानी नोटका लागि मात्र रेकर्ड गर्न सक्छु?] धन्यवाद।”',
      ne: '“नमस्ते, मेरो नाम ______ हो। म नेपाल गाइड परियोजनामा काम गर्दैछु। नेपाली नागरिकलाई राहदानी र अन्य सेवाका लागि कुन कागजात चाहिन्छ र कहाँ समस्या हुन्छ भनेर हामी बुझ्दैछौं। के म तपाईंलाई करिब १० मिनेटका लागि केही प्रश्न सोध्न सक्छु? तपाईं कुनै पनि प्रश्न छोड्न वा कुनै पनि बेला रोक्न सक्नुहुन्छ। म तपाईंको नागरिकता वा राहदानी नम्बर लेख्दिनँ। के म नोट लेख्न सक्छु? [रेकर्ड गर्ने भए: के म यो कुराकानी नोटका लागि मात्र रेकर्ड गर्न सक्छु?] धन्यवाद।”'
    },
    'guide.questions_eyebrow': { en: 'The interview', ne: 'अन्तर्वार्ता' },
    'guide.questions_title': { en: 'Nine questions, with room to listen', ne: 'नौ प्रश्न, सुन्नका लागि पर्याप्त समय' },
    'guide.questions_lead': {
      en: 'Ask the main questions in order, but do not rush. The prompts under each question are optional follow-ups. Leave the notes space blank when interviewing in person, or type into a separate notes file.',
      ne: 'मुख्य प्रश्नहरू क्रमैसँग सोध्नुहोस्, तर हतार नगर्नुहोस्। प्रत्येक प्रश्नमुनिका साना प्रश्नहरू आवश्यक परे मात्र सोध्नुपर्ने थप प्रश्न हुन्। अन्तर्वार्ताका क्रममा तल्लो नोट ठाउँ खाली छोड्नुहोस् वा छुट्टै फाइलमा नोट लेख्नुहोस्।'
    },
    'guide.prompts': { en: 'Follow-up prompts', ne: 'थप सोध्न सकिने प्रश्न' },
    'guide.notes': { en: 'Notes', ne: 'नोट' },
    'guide.after_eyebrow': { en: 'After the interview', ne: 'अन्तर्वार्तापछि' },
    'guide.after_title': { en: 'Close the loop', ne: 'काम पूरा गर्नुहोस्' },
    'guide.after.1': {
      en: 'Thank the person and ask if they would like to be contacted when the guide is finished.',
      ne: 'धन्यवाद दिनुहोस् र गाइड तयार भएपछि सम्पर्क गर्न चाहनुहुन्छ कि सोध्नुहोस्।'
    },
    'guide.after.2': {
      en: 'Within 24 hours, write your rough notes up in full sentences while the conversation is fresh.',
      ne: '२४ घण्टाभित्र कुराकानी ताजै छँदा आफ्ना छोटा नोटलाई पूरा वाक्यमा लेख्नुहोस्।'
    },
    'guide.after.3': {
      en: 'Use a code (P01, P02…) instead of real names in your report, and keep the code key separate.',
      ne: 'प्रतिवेदनमा वास्तविक नामको साटो सङ्केत (P01, P02…) प्रयोग गर्नुहोस् र सङ्केतको सूची अलग राख्नुहोस्।'
    },
    'guide.after.4': {
      en: 'Compare what people said with the official Department of Passports website and note any gaps between the two.',
      ne: 'मानिसले भनेका कुरा राहदानी विभागको आधिकारिक वेबसाइटसँग तुलना गर्नुहोस् र दुईबीचको फरक टिप्नुहोस्।'
    },
    'guide.sheet_eyebrow': { en: 'Printable page', ne: 'प्रिन्ट गर्न मिल्ने पृष्ठ' },
    'guide.sheet_title': { en: 'Interview notes sheet', ne: 'अन्तर्वार्ता नोट पाना' },
    'guide.field.date': { en: 'Date', ne: 'मिति' },
    'guide.field.place': { en: 'Place / call', ne: 'स्थान / कल' },
    'guide.field.code': { en: 'Participant code', ne: 'सहभागी सङ्केत' },
    'guide.field.age': { en: 'Age group', ne: 'उमेर समूह' },
    'guide.field.district': { en: 'District / country', ne: 'जिल्ला / देश' },
    'guide.field.language': { en: 'Language', ne: 'भाषा' },
    'guide.field.consent': { en: 'Consent to take notes', ne: 'नोट लिन सहमति' },
    'guide.field.recording': { en: 'Consent to record', ne: 'रेकर्ड गर्न सहमति' },
    'guide.field.yes': { en: 'Yes', ne: 'हो' },
    'guide.field.no': { en: 'No', ne: 'होइन' },
    'guide.field.notes': { en: 'What did they say? (Use their words where you can.)', ne: 'उहाँले के भन्नुभयो? (सकेसम्म उहाँकै शब्दमा लेख्नुहोस्।)' },
    'guide.field.followup': { en: 'Surprises, gaps, or things to check', ne: 'अप्रत्याशित कुरा, कमी वा जाँच्नुपर्ने विषय' },
    'guide.reminder': {
      en: 'Never write citizenship numbers, passport numbers, bank details or other sensitive IDs in your notes.',
      ne: 'आफ्नो नोटमा नागरिकता नम्बर, राहदानी नम्बर, बैंक विवरण वा अन्य संवेदनशील परिचयपत्र कहिल्यै नलेख्नुहोस्।'
    },

    // Payload / export labels for conditional interview fields
    'export.name': { en: 'Interview — name', ne: 'अन्तर्वार्ता — नाम' },
    'export.contact': { en: 'Interview — phone or email', ne: 'अन्तर्वार्ता — फोन वा इमेल' },
    'export.preferred_time': { en: 'Interview — best time to call', ne: 'अन्तर्वार्ता — सम्पर्कको उपयुक्त समय' },
    'export.consent': { en: 'Interview — consent to be contacted', ne: 'अन्तर्वार्ता — सम्पर्क गर्न सहमति' },
    'export.consent_yes': { en: 'Yes', ne: 'हो' }
  };

  const survey = {
    title: {
      en: 'Nepal Guide — Passport & Citizen Documents Survey',
      ne: 'नेपाल गाइड — राहदानी र नागरिक कागजात सर्वेक्षण'
    },
    steps: [
      {
        id: 'about',
        label: { en: 'About you', ne: 'तपाईंबारे' },
        title: { en: 'First, a little about you', ne: 'पहिले तपाईंबारे अलिकति' },
        intro: {
          en: 'These details help us understand who we are hearing from. We never ask for your name or ID numbers here.',
          ne: 'यी विवरणले कसका आवाज हामी सुन्दैछौं भन्ने बुझ्न मद्दत गर्छन्। यहाँ हामी तपाईंको नाम वा परिचयपत्र नम्बर सोध्दैनौं।'
        }
      },
      {
        id: 'passport',
        label: { en: 'Passport basics', ne: 'राहदानीको आधार' },
        title: { en: 'Passport basics', ne: 'राहदानीको आधार' },
        intro: {
          en: 'Answer from what you know. There is no negative marking — we want to see where people need clearer information.',
          ne: 'तपाईंलाई आएको ज्ञानअनुसार उत्तर दिनुहोस्। गलत उत्तरको नम्बर काटिँदैन — कहाँ प्रष्ट सूचना चाहिएको छ, हामी त्यही बुझ्न चाहन्छौं।'
        }
      },
      {
        id: 'documents',
        label: { en: 'Other documents', ne: 'अन्य कागजात' },
        title: { en: 'Beyond the passport', ne: 'राहदानीबाहेकका कागजात' },
        intro: {
          en: 'Citizens need papers for school, work, banking, voting and more. Tell us which ones you have handled — and where the process gets stuck.',
          ne: 'विद्यालय, काम, बैंक, मतदान र अन्य धेरै कुराका लागि नागरिकलाई कागजात चाहिन्छ। तपाईंले कुन कुन कागजातको काम गर्नुभएको छ र प्रक्रिया कहाँ अड्किन्छ, बताउनुहोस्।'
        }
      },
      {
        id: 'ideas',
        label: { en: 'Your ideas', ne: 'तपाईंका सुझाव' },
        title: { en: 'Your ideas for a better guide', ne: 'अझ राम्रो गाइडका लागि तपाईंका सुझाव' },
        intro: {
          en: 'Now tell us what would actually help people like you.',
          ne: 'अब तपाईंजस्तै मानिसलाई साँच्चै के कुराले मद्दत गर्छ, बताउनुहोस्।'
        }
      },
      {
        id: 'interview',
        label: { en: 'Interview', ne: 'अन्तर्वार्ता' },
        title: { en: 'Would you like to say a little more?', ne: 'केही थप भन्न चाहनुहुन्छ?' },
        intro: {
          en: 'We are also doing short 10-minute interviews to bring real stories into the Nepal Guide. This last part is completely optional.',
          ne: 'नेपाल गाइडमा वास्तविक अनुभव समेट्न हामी १० मिनेटका छोटा अन्तर्वार्ता पनि गर्दैछौं। यो अन्तिम भाग पूर्ण रूपमा वैकल्पिक हो।'
        }
      }
    ],
    questions: [
      // ── Step 1: About you ──────────────────────────────────────────────
      {
        id: 'age_group', number: 1, step: 0, type: 'radio', required: true, columns: 2,
        prompt: { en: 'Which age group are you in?', ne: 'तपाईं कुन उमेर समूहमा हुनुहुन्छ?' },
        options: [
          { value: 'under_16', label: { en: 'Under 16', ne: '१६ वर्ष मुनि' } },
          { value: '16_24', label: { en: '16–24', ne: '१६–२४' } },
          { value: '25_34', label: { en: '25–34', ne: '२५–३४' } },
          { value: '35_44', label: { en: '35–44', ne: '३५–४४' } },
          { value: '45_59', label: { en: '45–59', ne: '४५–५९' } },
          { value: '60_plus', label: { en: '60 or older', ne: '६० वा माथि' } }
        ]
      },
      {
        id: 'province', number: 2, step: 0, type: 'radio', required: true, columns: 2,
        prompt: { en: 'Where do you currently live?', ne: 'तपाईं अहिले कहाँ बस्नुहुन्छ?' },
        options: [
          { value: 'koshi', label: { en: 'Koshi', ne: 'कोशी' } },
          { value: 'madhesh', label: { en: 'Madhesh', ne: 'मधेस' } },
          { value: 'bagmati', label: { en: 'Bagmati', ne: 'बागमती' } },
          { value: 'gandaki', label: { en: 'Gandaki', ne: 'गण्डकी' } },
          { value: 'lumbini', label: { en: 'Lumbini', ne: 'लुम्बिनी' } },
          { value: 'karnali', label: { en: 'Karnali', ne: 'कर्णाली' } },
          { value: 'sudurpashchim', label: { en: 'Sudurpashchim', ne: 'सुदूरपश्चिम' } },
          { value: 'outside_nepal', label: { en: 'Outside Nepal', ne: 'नेपालबाहिर' } }
        ]
      },
      {
        id: 'occupation', number: 3, step: 0, type: 'radio', required: true, columns: 2,
        prompt: { en: 'What best describes what you are doing now?', ne: 'अहिले तपाईं मुख्य रूपमा के गर्दै हुनुहुन्छ?' },
        options: [
          { value: 'student', label: { en: 'Student', ne: 'विद्यार्थी' } },
          { value: 'employed', label: { en: 'Employed', ne: 'जागिरे' } },
          { value: 'self_employed', label: { en: 'Self-employed or business', ne: 'स्वरोजगार वा व्यवसाय' } },
          { value: 'looking_for_work', label: { en: 'Looking for work', ne: 'काम खोज्दै' } },
          { value: 'homemaker', label: { en: 'Homemaker', ne: 'गृहिणी' } },
          { value: 'retired', label: { en: 'Retired', ne: 'अवकाशप्राप्त' } },
          { value: 'other', label: { en: 'Other', ne: 'अन्य' } }
        ]
      },
      {
        id: 'gender', number: 4, step: 0, type: 'radio', required: false, columns: 2,
        prompt: { en: 'How do you identify?', ne: 'तपाईं आफूलाई कसरी चिनाउनुहुन्छ?' },
        helper: { en: 'Optional — skip if you prefer.', ne: 'वैकल्पिक — नचाहनुहुन्छ भने छोड्नुहोस्।' },
        options: [
          { value: 'female', label: { en: 'Female', ne: 'महिला' } },
          { value: 'male', label: { en: 'Male', ne: 'पुरुष' } },
          { value: 'other', label: { en: 'Other', ne: 'अन्य' } },
          { value: 'prefer_not_to_say', label: { en: 'Prefer not to say', ne: 'भन्न चाहन्नँ' } }
        ]
      },

      // ── Step 2: Passport basics ────────────────────────────────────────
      {
        id: 'passport_status', number: 5, step: 1, type: 'radio', required: true, columns: 2,
        prompt: { en: 'Do you currently have a Nepali passport?', ne: 'तपाईंसँग अहिले नेपाली राहदानी छ?' },
        options: [
          { value: 'valid', label: { en: 'Yes, and it is valid', ne: 'छ, र त्यो वैध छ' } },
          { value: 'expired', label: { en: 'Yes, but it has expired', ne: 'छ, तर म्याद सकिएको छ' } },
          { value: 'never', label: { en: 'No, I have never had one', ne: 'छैन, मैले कहिल्यै लिएको छैन' } },
          { value: 'in_progress', label: { en: 'My application is in progress', ne: 'मेरो आवेदन प्रक्रियामा छ' } },
          { value: 'not_sure', label: { en: 'Not sure', ne: 'निश्चित छैन' } }
        ]
      },
      {
        id: 'applied_before', number: 6, step: 1, type: 'radio', required: true, columns: 2,
        prompt: { en: 'Have you ever applied for a Nepali passport or helped someone else apply?', ne: 'तपाईंले कहिल्यै नेपाली राहदानीको आवेदन दिनुभएको छ वा अरूलाई आवेदन दिन मद्दत गर्नुभएको छ?' },
        options: [
          { value: 'self', label: { en: 'Yes, for myself', ne: 'हो, आफ्ना लागि' } },
          { value: 'helped_other', label: { en: 'Yes, helped someone else', ne: 'हो, अरूलाई मद्दत गरेको छु' } },
          { value: 'both', label: { en: 'Yes, both', ne: 'हो, दुवै' } },
          { value: 'never', label: { en: 'No, never', ne: 'छैन, कहिल्यै छैन' } }
        ]
      },
      {
        id: 'passport_docs', number: 7, step: 1, type: 'checkbox', required: true, columns: 1,
        prompt: { en: 'In your opinion, which documents are needed for a first-time ordinary passport?', ne: 'तपाईंको विचारमा पहिलो पटक साधारण राहदानी बनाउन के के कागजात चाहिन्छन्?' },
        helper: {
          en: 'Choose all you believe are needed. Some apply only in special cases, such as for children or renewals.',
          ne: 'तपाईंलाई आवश्यक लाग्ने सबै छान्नुहोस्। केही कागजात बालबालिका वा नवीकरण जस्ता विशेष अवस्थामा मात्र चाहिन्छन्।'
        },
        options: [
          { value: 'citizenship', label: { en: 'Original citizenship certificate', ne: 'सक्कल नागरिकता प्रमाणपत्र' } },
          { value: 'online_form', label: { en: 'Online pre-enrolment form with barcode/QR (PDF or printout)', ne: 'बारकोड/QR सहितको अनलाइन प्रि-इनरोलमेन्ट फारम (PDF वा प्रिन्ट)' } },
          { value: 'nin', label: { en: 'National Identity Number (NIN) / National ID', ne: 'राष्ट्रिय परिचयपत्र नम्बर (NIN) / राष्ट्रिय परिचयपत्र' } },
          { value: 'old_passport', label: { en: 'Previous passport (for renewal, lost or damaged cases)', ne: 'पुरानो राहदानी (नवीकरण, हराएको वा क्षतिग्रस्त अवस्थामा)' } },
          { value: 'birth_or_minor', label: { en: 'Birth registration or Minor Identity Card (for children or children born abroad)', ne: 'जन्मदर्ता वा नाबालक परिचयपत्र (बालबालिका वा विदेशमा जन्मिएको हकमा)' } },
          { value: 'migration', label: { en: 'Migration certificate (if address changed)', ne: 'बसाइँसराइ प्रमाणपत्र (ठेगाना परिवर्तन भएको भए)' } },
          { value: 'marriage', label: { en: 'Marriage certificate (if name or address changed after marriage)', ne: 'विवाह दर्ता प्रमाणपत्र (विवाहपछि नाम वा ठेगाना परिवर्तन भएको भए)' } },
          { value: 'see', label: { en: 'School Leaving Certificate (SEE / SLC)', ne: 'एसईई / एसएलसी प्रमाणपत्र' } },
          { value: 'voter_id', label: { en: 'Voter ID card', ne: 'मतदाता परिचयपत्र' } },
          { value: 'driving_licence', label: { en: 'Driving licence', ne: 'सवारी चालक अनुमतिपत्र' } },
          { value: 'pan', label: { en: 'PAN card', ne: 'प्यान कार्ड' } },
          { value: 'not_sure', label: { en: 'Not sure', ne: 'थाहा छैन' }, exclusive: true }
        ]
      },
      {
        id: 'passport_fee_guess', number: 8, step: 1, type: 'radio', required: true, columns: 2,
        prompt: { en: 'What do you think a new 34-page ordinary passport costs in Nepal (normal service)?', ne: 'नेपालमा नयाँ ३४ पृष्ठको साधारण राहदानी बनाउन कति शुल्क लाग्छ (सामान्य सेवा)?' },
        helper: { en: 'A rough guess is fine — this is not a test.', ne: 'अन्दाज गरेर भए पनि हुन्छ — यो परीक्षा होइन।' },
        options: [
          { value: 'under_3000', label: { en: 'Under Rs 3,000', ne: 'रु. ३,००० मुनि' } },
          { value: '3000_6000', label: { en: 'Rs 3,000 – 6,000', ne: 'रु. ३,००० – ६,०००' } },
          { value: '6001_10000', label: { en: 'Rs 6,001 – 10,000', ne: 'रु. ६,००१ – १०,०००' } },
          { value: 'over_10000', label: { en: 'More than Rs 10,000', ne: 'रु. १०,००० भन्दा बढी' } },
          { value: 'not_sure', label: { en: 'Not sure', ne: 'थाहा छैन' } }
        ]
      },
      {
        id: 'passport_knowledge', number: 9, step: 1, type: 'scale', required: true, min: 1, max: 5,
        prompt: { en: 'How confident are you about the passport application process?', ne: 'राहदानी आवेदन प्रक्रियाबारे तपाईं कति आत्मविश्वासी हुनुहुन्छ?' },
        minLabel: { en: 'Not confident at all', ne: 'पटक्कै आत्मविश्वासी छैन' },
        maxLabel: { en: 'Very confident', ne: 'धेरै आत्मविश्वासी छु' }
      },

      // ── Step 3: Other documents ────────────────────────────────────────
      {
        id: 'docs_applied', number: 10, step: 2, type: 'checkbox', required: true, columns: 2,
        prompt: { en: 'Which of these documents have you ever applied for, or helped someone else apply for?', ne: 'यीमध्ये कुन कागजातका लागि तपाईंले आफैं आवेदन दिनुभएको वा अरूलाई मद्दत गर्नुभएको छ?' },
        options: [
          { value: 'citizenship', label: { en: 'Citizenship certificate', ne: 'नागरिकता प्रमाणपत्र' } },
          { value: 'national_id', label: { en: 'National ID', ne: 'राष्ट्रिय परिचयपत्र' } },
          { value: 'passport', label: { en: 'Passport', ne: 'राहदानी' } },
          { value: 'driving_licence', label: { en: 'Driving licence', ne: 'सवारी चालक अनुमतिपत्र' } },
          { value: 'pan', label: { en: 'PAN card', ne: 'प्यान कार्ड' } },
          { value: 'voter_id', label: { en: 'Voter ID', ne: 'मतदाता परिचयपत्र' } },
          { value: 'birth_registration', label: { en: 'Birth registration', ne: 'जन्मदर्ता' } },
          { value: 'marriage_registration', label: { en: 'Marriage registration', ne: 'विवाह दर्ता' } },
          { value: 'migration', label: { en: 'Migration certificate', ne: 'बसाइँसराइ प्रमाणपत्र' } },
          { value: 'police_report', label: { en: 'Police report', ne: 'प्रहरी प्रतिवेदन' } },
          { value: 'none', label: { en: 'None of these', ne: 'यीमध्ये कुनै पनि छैन' }, exclusive: true }
        ]
      },
      {
        id: 'hardest_doc', number: 11, step: 2, type: 'radio', required: false, columns: 2,
        prompt: { en: 'Which document was the hardest to get?', ne: 'कुन कागजात बनाउन सबभन्दा गाह्रो भयो?' },
        helper: { en: 'Optional — skip if you have not applied for any.', ne: 'वैकल्पिक — कुनै आवेदन नदिएको भए छोड्नुहोस्।' },
        options: [
          { value: 'citizenship', label: { en: 'Citizenship certificate', ne: 'नागरिकता प्रमाणपत्र' } },
          { value: 'national_id', label: { en: 'National ID', ne: 'राष्ट्रिय परिचयपत्र' } },
          { value: 'passport', label: { en: 'Passport', ne: 'राहदानी' } },
          { value: 'driving_licence', label: { en: 'Driving licence', ne: 'सवारी चालक अनुमतिपत्र' } },
          { value: 'pan', label: { en: 'PAN card', ne: 'प्यान कार्ड' } },
          { value: 'voter_id', label: { en: 'Voter ID', ne: 'मतदाता परिचयपत्र' } },
          { value: 'registration', label: { en: 'Birth, marriage or migration registration', ne: 'जन्म, विवाह वा बसाइँसराइ दर्ता' } },
          { value: 'none_easy', label: { en: 'None — they were all easy', ne: 'कुनै पनि होइन — सबै सजिला थिए' } },
          { value: 'not_applicable', label: { en: 'Not applicable', ne: 'लागू हुँदैन' } }
        ]
      },
      {
        id: 'difficulties', number: 12, step: 2, type: 'checkbox', required: true, columns: 2,
        prompt: { en: 'What makes getting government documents difficult? Choose all that apply.', ne: 'सरकारी कागजात बनाउन के कुराले गाह्रो बनाउँछ? लागू हुने सबै छान्नुहोस्।' },
        options: [
          { value: 'not_knowing', label: { en: 'Not knowing which documents to bring', ne: 'कुन कागजात लैजाने भन्ने थाहा नहुनु' } },
          { value: 'queues', label: { en: 'Long queues and waiting', ne: 'लामो लाइन र पर्खाइ' } },
          { value: 'distance', label: { en: 'Travel distance to the office', ne: 'कार्यालय पुग्न टाढा हुनु' } },
          { value: 'cost', label: { en: 'Fees and travel costs', ne: 'शुल्क र यात्रा खर्च' } },
          { value: 'online', label: { en: 'Difficult online forms or technology', ne: 'गाह्रो अनलाइन फारम वा प्रविधि' } },
          { value: 'staff', label: { en: 'Unhelpful behaviour of staff', ne: 'कर्मचारीको सहयोग नपाउनु' } },
          { value: 'rejected', label: { en: 'Documents being rejected again and again', ne: 'कागजात बारम्बार अस्वीकृत हुनु' } },
          { value: 'rules', label: { en: 'Complicated rules or language', ne: 'जटिल नियम वा भाषा' } },
          { value: 'extra_fees', label: { en: 'Extra or unofficial fees', ne: 'थप वा अनौपचारिक शुल्क' } },
          { value: 'no_difficulty', label: { en: 'No major difficulty', ne: 'ठूलो समस्या छैन' }, exclusive: true },
          { value: 'other', label: { en: 'Other', ne: 'अन्य' } }
        ]
      },

      // ── Step 4: Your ideas ─────────────────────────────────────────────
      {
        id: 'info_ease', number: 13, step: 3, type: 'scale', required: true, min: 1, max: 5,
        prompt: { en: 'How easy is it to find clear, reliable information about required documents?', ne: 'आवश्यक कागजातबारे स्पष्ट र भरपर्दो सूचना पाउन कत्तिको सजिलो छ?' },
        minLabel: { en: 'Very difficult', ne: 'धेरै गाह्रो' },
        maxLabel: { en: 'Very easy', ne: 'धेरै सजिलो' }
      },
      {
        id: 'helpful_support', number: 14, step: 3, type: 'radio', required: true, columns: 2,
        prompt: { en: 'What would help you most when dealing with government documents?', ne: 'सरकारी कागजातको काम गर्दा तपाईंलाई सबभन्दा धेरै कुन कुराले मद्दत गर्छ?' },
        options: [
          { value: 'website', label: { en: 'A simple, reliable website guide', ne: 'सरल र भरपर्दो वेबसाइट गाइड' } },
          { value: 'app', label: { en: 'A mobile app with a checklist', ne: 'चेकलिस्टसहितको मोबाइल एप' } },
          { value: 'chat', label: { en: 'Help on WhatsApp or Viber', ne: 'WhatsApp वा Viber मा सहयोग' } },
          { value: 'posters', label: { en: 'Printed posters at ward offices', ne: 'वडा कार्यालयमा प्रिन्ट पोस्टर' } },
          { value: 'videos', label: { en: 'Short videos in Nepali', ne: 'नेपालीमा छोटा भिडियो' } },
          { value: 'desk', label: { en: 'An in-person help desk', ne: 'कार्यालयमै सोध्न पाइने सहयोग डेस्क' } }
        ]
      },
      {
        id: 'suggestion', number: 15, step: 3, type: 'textarea', required: false, maxLength: 400, rows: 4,
        prompt: { en: 'What is one change that would make passport or document services easier for Nepali citizens?', ne: 'नेपाली नागरिकका लागि राहदानी वा कागजात सेवा सजिलो बनाउन एउटा के परिवर्तन गर्नुपर्छ?' },
        helper: { en: 'Optional. Please do not include personal ID numbers.', ne: 'वैकल्पिक। कृपया व्यक्तिगत परिचयपत्र नम्बर नलेख्नुहोस्।' },
        placeholder: { en: 'Share one idea in a sentence or two…', ne: 'एक-दुई वाक्यमा एउटा सुझाव लेख्नुहोस्…' }
      },
      {
        id: 'recommend', number: 16, step: 3, type: 'radio', required: true, columns: 3,
        prompt: { en: 'Would you recommend a free Nepal Guide for passport and document information?', ne: 'राहदानी र कागजातसम्बन्धी जानकारीका लागि निःशुल्क नेपाल गाइड तपाईं सिफारिस गर्नुहुन्छ?' },
        options: [
          { value: 'yes', label: { en: 'Yes, definitely', ne: 'हो, पक्कै' } },
          { value: 'maybe', label: { en: 'Maybe', ne: 'हुन सक्छ' } },
          { value: 'no', label: { en: 'No', ne: 'होइन' } }
        ]
      },

      // ── Step 5: Optional interview ─────────────────────────────────────
      {
        id: 'interview_willing', number: 17, step: 4, type: 'radio', required: true, columns: 1,
        prompt: { en: 'Would you be willing to join a short interview?', ne: 'के तपाईं छोटो अन्तर्वार्तामा सहभागी हुन चाहनुहुन्छ?' },
        options: [
          { value: 'no', label: { en: 'No, thank you — just submit my survey', ne: 'पर्दैन, धन्यवाद — सर्वेक्षण मात्र पेश गर्नुहोस्' } },
          { value: 'yes', label: { en: 'Yes, I can join a 10-minute interview', ne: 'हुन्छ, म १० मिनेटको अन्तर्वार्तामा सहभागी हुन सक्छु' } }
        ]
      },
      {
        id: 'interview_name', number: null, step: 4, type: 'text', required: true, core: false,
        conditional: { question: 'interview_willing', equals: 'yes' },
        prompt: { en: 'Your name', ne: 'तपाईंको नाम' },
        exportLabel: 'export.name',
        placeholder: { en: 'Full name', ne: 'पूरा नाम' },
        maxLength: 80, autocomplete: 'name'
      },
      {
        id: 'interview_contact', number: null, step: 4, type: 'text', required: true, core: false,
        conditional: { question: 'interview_willing', equals: 'yes' },
        prompt: { en: 'Phone or email', ne: 'फोन वा इमेल' },
        helper: { en: 'Used only to arrange the interview.', ne: 'अन्तर्वार्ताको समय मिलाउन मात्र प्रयोग गरिन्छ।' },
        exportLabel: 'export.contact',
        placeholder: { en: '98XXXXXXXX or you@example.com', ne: '९८XXXXXXXX वा you@example.com' },
        maxLength: 120, autocomplete: 'tel'
      },
      {
        id: 'interview_time', number: null, step: 4, type: 'text', required: false, core: false,
        conditional: { question: 'interview_willing', equals: 'yes' },
        prompt: { en: 'Best time to call', ne: 'सम्पर्क गर्न उपयुक्त समय' },
        exportLabel: 'export.preferred_time',
        placeholder: { en: 'e.g. weekday evenings', ne: 'जस्तै: कार्यदिनको साँझ' },
        maxLength: 80
      },
      {
        id: 'interview_consent', number: null, step: 4, type: 'consent', required: true, core: false,
        conditional: { question: 'interview_willing', equals: 'yes' },
        prompt: { en: 'I agree to be contacted about this project. I can ask to remove my details at any time.', ne: 'म यो परियोजनाबारे सम्पर्क गर्न सहमत छु। म कुनै पनि बेला आफ्नो विवरण हटाउन भन्न सक्छु।' },
        exportLabel: 'export.consent'
      }
    ]
  };

  const guide = {
    tips: [
      { key: '1' }, { key: '2' }, { key: '3' }, { key: '4' }
    ],
    questions: [
      {
        n: '01',
        q: {
          en: 'Tell me a little about yourself and where you live.',
          ne: 'आफ्नो र आफू बस्ने ठाउँबारे अलिकति बताउनुहोस्।'
        },
        prompts: [
          { en: 'What do you do for work or study?', ne: 'तपाईं काम वा पढाइ के गर्नुहुन्छ?' },
          { en: 'How long have you lived there?', ne: 'त्यहाँ कति समयदेखि बस्दै हुनुहुन्छ?' }
        ]
      },
      {
        n: '02',
        q: {
          en: 'Which citizen documents do you have — for example, citizenship, national ID, passport or licence? (Do not ask for numbers.)',
          ne: 'तपाईंसँग कुन कुन नागरिक कागजात छन् — जस्तै नागरिकता, राष्ट्रिय परिचयपत्र, राहदानी वा लाइसेन्स? (नम्बर नसोध्नुहोस्।)'
        },
        prompts: [
          { en: 'Which one did you get first?', ne: 'तीमध्ये पहिलो कुन पाउनुभयो?' },
          { en: 'Which was the easiest to get?', ne: 'कुन बनाउन सबभन्दा सजिलो भयो?' }
        ]
      },
      {
        n: '03',
        q: {
          en: 'If a friend wanted to get their first passport, what documents would you tell them to prepare?',
          ne: 'यदि तपाईंको साथीले पहिलो पटक राहदानी लिन चाह्यो भने उसलाई कुन कुन कागजात तयार पार्न भन्नुहुन्छ?'
        },
        prompts: [
          { en: 'Where did you learn that?', ne: 'त्यो तपाईंलाई कसरी थाहा भयो?' },
          { en: 'Is anything missing from that list?', ne: 'त्यो सूचीमा केही छुटेको छ कि?' }
        ]
      },
      {
        n: '04',
        q: {
          en: 'How do most people in your area find out which documents they need?',
          ne: 'तपाईंको क्षेत्रका धेरैजसो मानिसलाई कुन कागजात चाहिन्छ भन्ने कसरी थाहा हुन्छ?'
        },
        prompts: [
          { en: 'Website, notice board, family, friends or a broker?', ne: 'वेबसाइट, सूचना पाटी, परिवार, साथी वा दलाल?' },
          { en: 'How reliable is that information?', ne: 'त्यो जानकारी कत्तिको भरपर्दो हुन्छ?' }
        ]
      },
      {
        n: '05',
        q: {
          en: 'Think about the last time you went to a government office for a document. What went well, and what was difficult?',
          ne: 'पछिल्लो पटक कुनै सरकारी कार्यालयमा कागजातको काम गर्न जाँदा के राम्रो भयो र के गाह्रो भयो, सम्झनुहोस् त।'
        },
        prompts: [
          { en: 'How many visits did it take?', ne: 'कति पटक जानुपर्‍यो?' },
          { en: 'How did the staff treat you?', ne: 'कर्मचारीले तपाईंलाई कस्तो व्यवहार गर्नुभयो?' }
        ]
      },
      {
        n: '06',
        q: {
          en: 'Besides a passport, which documents do citizens need most — for school, work, banking, voting or travel? Which are the hardest to get?',
          ne: 'राहदानीबाहेक विद्यालय, काम, बैंक, मतदान वा यात्राका लागि नागरिकलाई सबभन्दा धेरै कुन कागजात चाहिन्छ? कुन बनाउन सबभन्दा गाह्रो हुन्छ?'
        },
        prompts: [
          { en: 'Why is that one harder?', ne: 'त्यो किन गाह्रो छ?' },
          { en: 'What did it cost in money and time?', ne: 'त्यसका लागि कति पैसा र समय लाग्यो?' }
        ]
      },
      {
        n: '07',
        q: {
          en: 'What information do people wish they had known before going to the office?',
          ne: 'कार्यालय जानुअघि मानिसहरूले के थाहा पाएको भए राम्रो हुन्थ्यो भन्ने तपाईंलाई लाग्छ?'
        },
        prompts: [
          { en: 'What should a simple guide include?', ne: 'सरल गाइडमा के के हुनुपर्छ?' },
          { en: 'What language or format would help most?', ne: 'कुन भाषा वा माध्यमले सबभन्दा धेरै मद्दत गर्छ?' }
        ]
      },
      {
        n: '08',
        q: {
          en: 'If you could change one thing about passport and document services, what would it be?',
          ne: 'राहदानी र कागजात सेवामा एउटा कुरा मात्र परिवर्तन गर्न पाए के परिवर्तन गर्नुहुन्छ?'
        },
        prompts: [
          { en: 'What difference would that make?', ne: 'त्यसले के फरक पार्छ?' },
          { en: 'Who should make it happen?', ne: 'त्यो कसले गर्नुपर्छ?' }
        ]
      },
      {
        n: '09',
        q: {
          en: 'What advice would you give to a student building a Nepal Guide for citizens? Is there anything else you want to add?',
          ne: 'नागरिकका लागि नेपाल गाइड बनाउँदै गरेको विद्यार्थीलाई तपाईं के सल्लाह दिनुहुन्छ? अन्त्यमा भन्न चाहेको अरू केही छ?'
        },
        prompts: [
          { en: 'Anything we forgot to ask?', ne: 'हामीले सोध्न बिर्सेको अरू केही छ?' }
        ]
      }
    ]
  };

  window.NEPAL_GUIDE = { copy: copy, survey: survey, guide: guide };
})();
