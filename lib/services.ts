import type { IconName } from "@/components/ui/ServiceIcon";

export type Service = {
  name: string;
  icon: IconName;
  blurb: string;
  /** slug of a dedicated treatment page, if one exists */
  page?: TreatmentSlug;
};

export type Category = { id: string; title: string; intro: string; services: Service[] };

export type TreatmentSlug =
  | "dental-implants"
  | "root-canal-treatment"
  | "teeth-whitening"
  | "braces-and-aligners"
  | "smile-designing"
  | "wisdom-tooth-removal"
  | "general-dentistry";

export const categories: Category[] = [
  {
    id: "general",
    title: "General Dentistry",
    intro: "Everyday care that keeps teeth and gums healthy and catches problems early.",
    services: [
      { name: "Teeth Cleaning", icon: "cleaning", blurb: "Professional scaling and polishing to remove plaque and tartar build-up.", page: "general-dentistry" },
      { name: "Tooth-Coloured Fillings", icon: "filling", blurb: "Natural-looking composite fillings that restore decayed or chipped teeth.", page: "general-dentistry" },
      { name: "Tooth Extraction", icon: "extraction", blurb: "Gentle removal of teeth that cannot be saved, with clear aftercare guidance." },
      { name: "Digital X-Ray", icon: "xray", blurb: "Detailed digital imaging that helps plan treatment accurately." },
    ],
  },
  {
    id: "restorative",
    title: "Root Canal & Restorative",
    intro: "Saving natural teeth where possible and rebuilding strength, function and comfort.",
    services: [
      { name: "Root Canal Treatment", icon: "rootcanal", blurb: "Treats infected or inflamed pulp to relieve pain and help save the natural tooth.", page: "root-canal-treatment" },
      { name: "Crowns & Bridges", icon: "crown", blurb: "Custom caps and fixed bridges that protect weakened teeth or replace missing ones." },
      { name: "Dentures", icon: "denture", blurb: "Removable full or partial dentures designed for comfort and a natural look." },
      { name: "Full Mouth Rehabilitation", icon: "rehab", blurb: "A planned, step-by-step approach to restoring the health and function of the whole mouth." },
    ],
  },
  {
    id: "implants",
    title: "Dental Implants",
    intro: "A fixed, long-term option for replacing missing teeth.",
    services: [
      { name: "Dental Implants", icon: "implant", blurb: "Titanium implant roots that support natural-looking crowns, bridges or dentures.", page: "dental-implants" },
    ],
  },
  {
    id: "cosmetic",
    title: "Cosmetic Dentistry",
    intro: "Aesthetic treatments planned around your face, your features and your goals.",
    services: [
      { name: "Smile Designing", icon: "smile", blurb: "A personalised plan that brings together shape, shade and alignment.", page: "smile-designing" },
      { name: "Teeth Whitening", icon: "whitening", blurb: "Professionally supervised whitening to brighten stained or dull teeth.", page: "teeth-whitening" },
      { name: "Veneers", icon: "veneer", blurb: "Thin, custom shells that refine the colour, shape and size of front teeth." },
      { name: "Cosmetic Dentistry", icon: "cosmetic", blurb: "Bonding, contouring and other refinements for a more confident smile." },
    ],
  },
  {
    id: "orthodontics",
    title: "Orthodontics",
    intro: "Straighter teeth and a healthier bite for teens and adults.",
    services: [
      { name: "Braces & Aligners", icon: "braces", blurb: "Metal, ceramic or clear aligner options to correct crowding, gaps and bite issues.", page: "braces-and-aligners" },
    ],
  },
  {
    id: "surgery",
    title: "Oral Surgery",
    intro: "Minor surgical procedures carried out with care, planning and clear aftercare.",
    services: [
      { name: "Oral Surgery", icon: "surgery", blurb: "Minor oral surgical procedures performed with careful planning." },
      { name: "Wisdom Tooth Removal", icon: "wisdom", blurb: "Assessment and removal of impacted or problematic wisdom teeth.", page: "wisdom-tooth-removal" },
      { name: "Gum Treatment", icon: "gum", blurb: "Care for bleeding, swollen or receding gums and gum disease." },
    ],
  },
  {
    id: "additional",
    title: "Additional Care",
    intro: "Thoughtful care for little smiles, and help when something hurts.",
    services: [
      { name: "Kids' Dental Care", icon: "kids", blurb: "Friendly, patient visits that help children feel comfortable at the dentist." },
      { name: "Emergency Dental Care", icon: "emergency", blurb: "Prompt attention for toothache, swelling, broken teeth and dental injuries." },
    ],
  },
];

export const allServices = categories.flatMap((c) => c.services);

/** Services highlighted on the homepage */
export const featured: { name: string; icon: IconName; blurb: string; href: string; tone: "blue" | "black" | "white" | "yellow" }[] = [
  { name: "Dental Implants", icon: "implant", blurb: "Fixed, natural-looking replacements for missing teeth.", href: "/services/dental-implants", tone: "black" },
  { name: "Root Canal Treatment", icon: "rootcanal", blurb: "Relieve pain and help save your natural tooth.", href: "/services/root-canal-treatment", tone: "white" },
  { name: "Smile Designing", icon: "smile", blurb: "A personalised plan for the smile you have in mind.", href: "/services/smile-designing", tone: "blue" },
  { name: "Teeth Whitening", icon: "whitening", blurb: "Professionally supervised brightening.", href: "/services/teeth-whitening", tone: "white" },
  { name: "Braces & Aligners", icon: "braces", blurb: "Straighter teeth, metal, ceramic or clear.", href: "/services/braces-and-aligners", tone: "white" },
  { name: "Kids' Dental Care", icon: "kids", blurb: "Gentle first visits and preventive care.", href: "/services#additional", tone: "yellow" },
];

export type Treatment = {
  slug: TreatmentSlug;
  title: string;
  category: string;
  icon: IconName;
  metaDescription: string;
  headline: string;
  intro: string;
  suitability: string[];
  benefits: { title: string; text: string }[];
  steps: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  related: TreatmentSlug[];
};

export const treatments: Record<TreatmentSlug, Treatment> = {
  "dental-implants": {
    slug: "dental-implants",
    title: "Dental Implants",
    category: "Dental Implants",
    icon: "implant",
    metaDescription:
      "Dental implants in Najafgarh, New Delhi at Dental Clinic by Dr. Neha Deswal. Learn how implants replace missing teeth, who they may suit and what to expect.",
    headline: "Replace missing teeth with a fixed, natural-looking foundation.",
    intro:
      "A dental implant is a small titanium post placed in the jawbone where a tooth is missing. Once it has bonded with the bone, it supports a custom crown, bridge or denture. Implants are one of several options for replacing teeth, and we will talk you through each of them before you decide.",
    suitability: [
      "Adults with one or more missing teeth",
      "People finding removable dentures loose or uncomfortable",
      "Patients with healthy gums, or gum disease that has been treated",
      "Enough jawbone to support an implant (or suitability for bone grafting)",
    ],
    benefits: [
      { title: "Fixed in place", text: "Implant-supported teeth do not need to be removed for cleaning like conventional dentures." },
      { title: "Protects neighbouring teeth", text: "Unlike a conventional bridge, adjacent healthy teeth usually do not need to be reshaped." },
      { title: "Natural appearance", text: "Crowns are shade-matched to blend with your surrounding teeth." },
      { title: "Supports the jawbone", text: "An implant can help reduce the bone loss that often follows tooth loss." },
    ],
    steps: [
      { title: "Consultation & imaging", text: "We examine your mouth, review X-rays and discuss whether an implant is suitable for you." },
      { title: "Treatment planning", text: "You receive a clear plan covering stages, timelines and costs before anything begins." },
      { title: "Implant placement", text: "The implant is placed under local anaesthesia. Healing and bonding with the bone typically take a few months." },
      { title: "Final restoration", text: "A custom crown, bridge or denture is fitted, followed by aftercare and review visits." },
    ],
    faqs: [
      { q: "Is implant placement painful?", a: "The procedure is carried out under local anaesthesia, so you should not feel pain during it. Some soreness and swelling afterwards is common and is usually managed with the medication and aftercare we advise." },
      { q: "How long does the whole process take?", a: "It varies from person to person. Healing after placement often takes a few months before the final tooth is fitted. Your plan will include an expected timeline." },
      { q: "How long do implants last?", a: "With good oral hygiene and regular check-ups, implants can last many years. Longevity depends on factors such as oral health, smoking and general health, so no specific lifespan can be guaranteed." },
      { q: "Can anyone get an implant?", a: "Not everyone is suitable. Bone volume, gum health and certain medical conditions all matter. A clinical examination is needed to advise you properly." },
    ],
    related: ["general-dentistry", "smile-designing", "root-canal-treatment"],
  },
  "root-canal-treatment": {
    slug: "root-canal-treatment",
    title: "Root Canal Treatment",
    category: "Root Canal & Restorative",
    icon: "rootcanal",
    metaDescription:
      "Root canal treatment (RCT) in Najafgarh, New Delhi. Understand when RCT is needed, how it is done and what to expect at Dental Clinic by Dr. Neha Deswal.",
    headline: "Relieve the pain. Keep your natural tooth.",
    intro:
      "Root canal treatment removes infected or inflamed tissue (the pulp) from inside a tooth, then cleans, shapes and seals the canals. It is often the best way to relieve tooth pain caused by deep decay or infection while keeping your natural tooth.",
    suitability: [
      "Persistent or severe toothache",
      "Lingering sensitivity to hot or cold",
      "Swelling or tenderness in the gum near a tooth",
      "Deep decay, a cracked tooth or infection seen on an X-ray",
    ],
    benefits: [
      { title: "Relieves pain", text: "Removing the inflamed or infected pulp addresses a common cause of severe toothache." },
      { title: "Saves the natural tooth", text: "Keeping your own tooth is often preferable to extraction and replacement." },
      { title: "Restores function", text: "After treatment, a filling or crown lets you bite and chew normally again." },
      { title: "Stops infection spreading", text: "Treating the infection protects surrounding bone and tissue." },
    ],
    steps: [
      { title: "Diagnosis", text: "A clinical examination and digital X-ray help us confirm whether RCT is needed." },
      { title: "Comfortable numbing", text: "The tooth is numbed with local anaesthesia so treatment is as comfortable as possible." },
      { title: "Cleaning & sealing", text: "Infected tissue is removed and the canals are cleaned, shaped and sealed. This may take one or more visits." },
      { title: "Restoration", text: "The tooth is restored with a filling and, often, a crown to protect it long term." },
    ],
    faqs: [
      { q: "Does a root canal hurt?", a: "The treatment is done under local anaesthesia, and many patients find it feels similar to having a filling. Mild tenderness for a few days afterwards is common." },
      { q: "How many visits will I need?", a: "Some root canals are completed in one visit, others need two or more, depending on the tooth and the infection." },
      { q: "Do I need a crown afterwards?", a: "Back teeth in particular are often crowned after RCT to protect them from fracture. We will advise based on how much tooth structure remains." },
      { q: "What if I avoid treatment?", a: "An untreated infection can worsen, cause swelling and spread, and the tooth may eventually need to be removed. Please seek advice early." },
    ],
    related: ["general-dentistry", "dental-implants", "wisdom-tooth-removal"],
  },
  "teeth-whitening": {
    slug: "teeth-whitening",
    title: "Teeth Whitening",
    category: "Cosmetic Dentistry",
    icon: "whitening",
    metaDescription:
      "Professional teeth whitening in Najafgarh, New Delhi. Safe, supervised whitening at Dental Clinic by Dr. Neha Deswal. Find out who it suits and what to expect.",
    headline: "A brighter smile, professionally supervised.",
    intro:
      "Professional whitening uses dentist-supervised whitening agents to lighten natural tooth colour and reduce stains from tea, coffee, food and ageing. We check that your teeth and gums are healthy before whitening, so results are achieved as safely as possible.",
    suitability: [
      "Yellowing or dullness from ageing, tea, coffee or food",
      "Healthy teeth and gums with no untreated decay",
      "Patients wanting a lighter shade before a special event",
      "Note: fillings, crowns and veneers do not change colour with whitening",
    ],
    benefits: [
      { title: "Dentist-supervised", text: "Your gums and teeth are protected and monitored throughout the process." },
      { title: "Personalised shade goals", text: "We discuss a realistic, natural-looking shade for your teeth." },
      { title: "Quick, non-invasive", text: "Whitening does not involve drilling or reshaping teeth." },
      { title: "Confidence boost", text: "A brighter smile can help you feel more confident in everyday life." },
    ],
    steps: [
      { title: "Check-up & shade record", text: "We examine your teeth, treat any problems first and record your starting shade." },
      { title: "Protection", text: "Your gums and soft tissues are protected before the whitening agent is applied." },
      { title: "Whitening session", text: "The whitening agent is applied according to the chosen protocol and carefully monitored." },
      { title: "Aftercare", text: "We share advice on sensitivity, foods to limit for a while and keeping results longer." },
    ],
    faqs: [
      { q: "Will whitening damage my enamel?", a: "When performed under professional supervision with appropriate products, whitening is considered safe for enamel. We assess your teeth first." },
      { q: "Is sensitivity normal?", a: "Temporary sensitivity is a common side effect and usually settles within a few days. Let us know if you already have sensitive teeth." },
      { q: "How long do results last?", a: "Results vary with diet, smoking and oral hygiene. Teeth can gradually re-stain over time, and touch-ups may be suggested." },
      { q: "How white will my teeth get?", a: "Everyone responds differently, so no particular shade can be guaranteed. We aim for a bright but natural result that suits you." },
    ],
    related: ["smile-designing", "general-dentistry", "braces-and-aligners"],
  },
  "braces-and-aligners": {
    slug: "braces-and-aligners",
    title: "Braces & Aligners",
    category: "Orthodontics",
    icon: "braces",
    metaDescription:
      "Braces and clear aligners in Najafgarh, New Delhi. Explore metal, ceramic and clear aligner options at Dental Clinic by Dr. Neha Deswal.",
    headline: "Straighter teeth. A healthier bite.",
    intro:
      "Orthodontic treatment gradually moves teeth into better positions using braces or clear aligners. Beyond appearance, well-aligned teeth can be easier to clean and may improve how your teeth bite together. We will explain the options that suit your teeth, lifestyle and budget.",
    suitability: [
      "Crowded, crooked or overlapping teeth",
      "Gaps between teeth",
      "Overbite, underbite, crossbite or open bite",
      "Teenagers and adults with healthy teeth and gums",
    ],
    benefits: [
      { title: "Options for you", text: "Metal braces, tooth-coloured ceramic braces or near-invisible clear aligners." },
      { title: "Easier cleaning", text: "Straighter teeth can be easier to brush and floss effectively." },
      { title: "Better bite", text: "Correcting the bite can help distribute chewing forces more evenly." },
      { title: "Planned progress", text: "Regular reviews keep treatment on track from start to finish." },
    ],
    steps: [
      { title: "Orthodontic assessment", text: "Examination, photographs and X-rays help us understand your bite and alignment." },
      { title: "Choosing your option", text: "We compare braces and aligners for your case, including timelines and costs." },
      { title: "Active treatment", text: "Braces are fitted, or aligners provided, with regular adjustment or review visits." },
      { title: "Retention", text: "Retainers help keep teeth in their new positions once active treatment ends." },
    ],
    faqs: [
      { q: "How long does treatment take?", a: "It depends on the complexity of the case. Many treatments take from several months to a couple of years. We will give you an estimate after your assessment." },
      { q: "Are aligners as effective as braces?", a: "Clear aligners work well for many cases, but some complex movements are better handled with braces. We will recommend what suits your teeth." },
      { q: "Am I too old for braces?", a: "There is no upper age limit as long as your teeth and gums are healthy. Many adults choose orthodontic treatment." },
      { q: "Do I need to wear a retainer?", a: "Yes. Teeth naturally tend to drift, and retainers help maintain your result." },
    ],
    related: ["smile-designing", "teeth-whitening", "general-dentistry"],
  },
  "smile-designing": {
    slug: "smile-designing",
    title: "Smile Designing",
    category: "Cosmetic Dentistry",
    icon: "smile",
    metaDescription:
      "Smile designing in Najafgarh, New Delhi with Dr. Neha Deswal, Dental Surgeon & Aesthetic Consultant. Personalised cosmetic smile planning.",
    headline: "A smile planned around you.",
    intro:
      "Smile designing is a personalised cosmetic plan that looks at your teeth, gums, lips and facial features together. It may combine treatments such as whitening, bonding, veneers, crowns or orthodontics to improve the harmony of your smile, while keeping it natural and healthy.",
    suitability: [
      "Discoloured, chipped or worn teeth",
      "Uneven tooth shapes or sizes",
      "Small gaps or mild misalignment",
      "Anyone wanting a coordinated, natural-looking smile makeover",
    ],
    benefits: [
      { title: "Holistic planning", text: "Shape, shade, proportion and alignment are considered together." },
      { title: "Natural aesthetics", text: "The goal is a smile that suits your face, not a one-size-fits-all look." },
      { title: "Clear options", text: "We explain each treatment involved, from conservative to comprehensive." },
      { title: "Health first", text: "Any underlying problems are addressed before cosmetic work begins." },
    ],
    steps: [
      { title: "Aesthetic consultation", text: "We discuss what you would like to change and assess your oral health." },
      { title: "Records & planning", text: "Photographs and examination help us create a treatment plan." },
      { title: "Treatment phases", text: "Treatments are carried out in a logical order, with your comfort in mind." },
      { title: "Review & maintenance", text: "We review the result and advise how to care for it long term." },
    ],
    faqs: [
      { q: "Is smile designing only cosmetic?", a: "Its focus is aesthetics, but healthy teeth and gums come first, so any necessary treatment is included in the plan." },
      { q: "Will my teeth look artificial?", a: "We aim for natural-looking results that suit your features. We will discuss expectations openly during planning." },
      { q: "How long does it take?", a: "It depends on which treatments are included. Simple plans may take a few visits; plans that include orthodontics take longer." },
      { q: "Can I see the plan before starting?", a: "Yes. We explain the proposed treatments, sequence and costs so you can decide with confidence." },
    ],
    related: ["teeth-whitening", "braces-and-aligners", "dental-implants"],
  },
  "wisdom-tooth-removal": {
    slug: "wisdom-tooth-removal",
    title: "Wisdom Tooth Removal",
    category: "Oral Surgery",
    icon: "wisdom",
    metaDescription:
      "Wisdom tooth removal in Najafgarh, New Delhi. Assessment and careful extraction of impacted wisdom teeth at Dental Clinic by Dr. Neha Deswal.",
    headline: "Careful care for troublesome wisdom teeth.",
    intro:
      "Wisdom teeth are the last molars to come through, usually in the late teens or twenties. When there is not enough room, they can become impacted, partially erupted or difficult to clean. Not every wisdom tooth needs removing. We assess yours and recommend removal only when it is in your interest.",
    suitability: [
      "Repeated pain, swelling or infection around a wisdom tooth",
      "Impacted or partially erupted wisdom teeth",
      "Decay in a wisdom tooth or the neighbouring molar",
      "Food trapping and gum inflammation at the back of the mouth",
    ],
    benefits: [
      { title: "Relief from recurring pain", text: "Removing a problematic wisdom tooth can stop repeated flare-ups." },
      { title: "Protects neighbouring teeth", text: "It reduces the risk of decay and damage to the adjacent molar." },
      { title: "Easier hygiene", text: "The back of the mouth becomes easier to keep clean." },
      { title: "Planned, not rushed", text: "X-rays help us plan the procedure carefully." },
    ],
    steps: [
      { title: "Assessment & X-ray", text: "We check the position of the tooth and its relationship to nearby structures." },
      { title: "Discussion", text: "We explain whether removal is advised, the procedure and possible after-effects." },
      { title: "Procedure", text: "The tooth is removed under local anaesthesia, with your comfort monitored throughout." },
      { title: "Healing & review", text: "You receive written aftercare advice and a review if needed." },
    ],
    faqs: [
      { q: "Do all wisdom teeth need to be removed?", a: "No. Healthy, well-positioned wisdom teeth that can be cleaned properly can often be left in place." },
      { q: "How long is recovery?", a: "Swelling and discomfort are common for a few days. Recovery varies with how difficult the extraction is." },
      { q: "What should I eat afterwards?", a: "Soft, cool foods for the first day or two. We will give you detailed aftercare instructions." },
      { q: "What if a tooth is deeply impacted?", a: "Some complex cases may need referral to an oral and maxillofacial surgeon. We will advise you honestly." },
    ],
    related: ["general-dentistry", "root-canal-treatment", "dental-implants"],
  },
  "general-dentistry": {
    slug: "general-dentistry",
    title: "General Dentistry",
    category: "General Dentistry",
    icon: "cleaning",
    metaDescription:
      "General dentistry in Najafgarh, New Delhi: check-ups, teeth cleaning, tooth-coloured fillings and digital X-rays at Dental Clinic by Dr. Neha Deswal.",
    headline: "Everyday care for a lifetime of healthy smiles.",
    intro:
      "General dentistry is the foundation of good oral health. Regular check-ups, professional cleaning, fillings and digital X-rays help prevent problems and catch them early, when treatment is usually simpler and more comfortable.",
    suitability: [
      "Routine check-ups for adults, seniors and children",
      "Bleeding gums, bad breath or tartar build-up",
      "Cavities, chipped teeth or worn fillings",
      "Anyone who has not seen a dentist in a while",
    ],
    benefits: [
      { title: "Prevention first", text: "Early detection can avoid more complex treatment later." },
      { title: "Fresher, cleaner mouth", text: "Professional cleaning removes deposits that brushing cannot." },
      { title: "Natural-looking fillings", text: "Tooth-coloured materials blend in with your teeth." },
      { title: "Clear explanations", text: "We show you what we see and explain every option." },
    ],
    steps: [
      { title: "Examination", text: "A thorough check of teeth, gums and soft tissues, with X-rays if required." },
      { title: "Cleaning", text: "Scaling and polishing to remove plaque, tartar and surface stains." },
      { title: "Treatment if needed", text: "Fillings or other care are explained and scheduled at your convenience." },
      { title: "Home-care advice", text: "Personalised tips on brushing, flossing and diet to protect your smile." },
    ],
    faqs: [
      { q: "How often should I visit the dentist?", a: "Many people benefit from a check-up and cleaning about every six months, but the right interval depends on your oral health." },
      { q: "Does teeth cleaning damage enamel?", a: "No. Professional scaling removes hardened deposits without harming healthy enamel. Some temporary sensitivity can occur." },
      { q: "Are digital X-rays safe?", a: "Digital dental X-rays use a low radiation dose and are taken only when clinically needed. Please tell us if you are pregnant." },
      { q: "Can I bring my child for a check-up?", a: "Yes. Early, positive visits help children feel comfortable at the dentist." },
    ],
    related: ["root-canal-treatment", "teeth-whitening", "wisdom-tooth-removal"],
  },
};

export const treatmentList = Object.values(treatments);
