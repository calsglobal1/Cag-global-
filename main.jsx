import React, { useEffect, useState } from "react";
import { toPng } from "html-to-image";
import { createRoot } from "react-dom/client";
import {
  BookOpen, Building2, HeartHandshake, GraduationCap, LogIn, LogOut,
  Mail, Phone, ChevronRight, Menu, X, AlertCircle
} from "lucide-react";
import { supabase, supabaseConfigured } from "./supabase.js";
import "./style.css";

const getCagOfficialLogoUrl = () => supabase?.storage.from("cag-brand-assets").getPublicUrl("official-logo.png").data?.publicUrl || "";

const arms = [
  { id: "CALS", name: "Counselor Awah Leadership School", tag: "LEARN",
    slogan: "Impacting Lives is the Mandate.",
    desc: "Leadership, public speaking, purpose discovery, entrepreneurship and practical skills.",
    icon: BookOpen },
  { id: "CARE", name: "Counselor Awah Real Estate", tag: "BUILD",
    slogan: "Comfort at its Peak.",
    desc: "Property information, real-estate enquiries and opportunities.",
    icon: Building2 },
  { id: "CALF", name: "Counselor Awah Leadership Foundation", tag: "IMPACT",
    slogan: "Empowering Communities.",
    desc: "Youth empowerment, education support, mentorship and community development.",
    icon: HeartHandshake }
];


const departments = [
  { name: "Leadership & Management", courses: [
    ["Foundations of Transformational Leadership", "Free", "2 weeks", "Understand leadership, self-leadership, integrity, vision and positive influence."],
    ["Leadership and Personal Effectiveness", "Paid", "3 weeks", "Build discipline, productivity, personal accountability and leadership confidence."],
    ["Team Building and Management", "Paid", "3 weeks", "Learn delegation, motivation, team culture and performance management."],
    ["Strategic Thinking and Decision Making", "Paid", "2 weeks", "Use practical frameworks to analyse problems and make responsible decisions."],
    ["Emotional Intelligence in Leadership", "Paid", "2 weeks", "Develop self-awareness, empathy and relationship skills."],
    ["Conflict Resolution and Negotiation", "Paid", "3 weeks", "Manage disagreements constructively and negotiate with integrity."]
  ]},
  { name: "Public Speaking & Communication", courses: [
    ["Public Speaking Fundamentals", "Paid", "3 weeks", "Plan, structure and deliver clear, confident presentations."],
    ["Overcoming Stage Fright", "Paid", "2 weeks", "Manage speaking anxiety through preparation and practice."],
    ["Voice, Articulation and Body Language", "Paid", "2 weeks", "Use vocal variety, clear speech and purposeful non-verbal communication."],
    ["Storytelling, Persuasion and Audience Engagement", "Paid", "3 weeks", "Use stories and ethical persuasion to connect with audiences."]
  ]},
  { name: "Entrepreneurship & Business Development", courses: [
    ["Entrepreneurship Foundations", "Paid", "3 weeks", "Identify opportunities and understand the foundations of starting a business."],
    ["Business Model and Business Planning", "Paid", "3 weeks", "Develop a practical business model, plan and basic financial assumptions."],
    ["Small Business Operations", "Paid", "3 weeks", "Understand customer service, record keeping and daily operations."],
    ["Innovation and Opportunity Identification", "Paid", "2 weeks", "Turn community needs and ideas into testable opportunities."]
  ]},
  { name: "Sales & Marketing", courses: [
    ["Sales Skills and Customer Relations", "Paid", "3 weeks", "Understand customer needs, ethical selling and follow-up."],
    ["Digital Marketing Fundamentals", "Paid", "3 weeks", "Learn content, audience targeting and basic campaign planning."],
    ["Personal Branding and Professional Presence", "Paid", "2 weeks", "Build a consistent and credible professional identity."],
    ["Negotiation and Client Management", "Paid", "2 weeks", "Prepare for negotiations and maintain productive client relationships."]
  ]},
  { name: "Digital & Technology Skills", courses: [
    ["Computer and Internet Literacy", "Paid", "2 weeks", "Build confidence with devices, files, email and safe internet use."],
    ["Graphic Design Fundamentals", "Paid", "4 weeks", "Learn visual communication and create simple digital designs."],
    ["Video Editing and Content Creation", "Paid", "4 weeks", "Plan, edit and publish clear short-form video content."],
    ["Productivity Tools for Work and Study", "Paid", "2 weeks", "Use documents, spreadsheets and presentations effectively."]
  ]},
  { name: "Personal Development & Purpose", courses: [
    ["Purpose Discovery and Personal Vision", "Paid", "2 weeks", "Reflect on values, strengths and meaningful goals."],
    ["Goal Setting and Self-Discipline", "Paid", "2 weeks", "Create realistic goals and consistent action routines."],
    ["Confidence and Personal Effectiveness", "Paid", "2 weeks", "Strengthen confidence, resilience and responsible habits."],
    ["Time Management and Productivity", "Paid", "2 weeks", "Prioritise tasks and manage time more intentionally."]
  ]},
  { name: "Financial Education", courses: [
    ["Personal Financial Literacy", "Paid", "3 weeks", "Understand budgeting, saving, spending and financial goals."],
    ["Money Management and Budgeting", "Paid", "2 weeks", "Build a workable budget and track everyday finances."],
    ["Introduction to Business Finance", "Paid", "3 weeks", "Understand revenue, costs, cash flow and basic business records."]
  ]}
].map((department, di) => ({ ...department, id: di + 1, courses: department.courses.map((c, ci) => ({ id: `${di+1}-${ci+1}`, title:c[0], feeType:c[1], duration:c[2], summary:c[3], department:department.name, modules: ["Introduction and learning objectives", "Core concepts and practical examples", "Applied activity or case study", "Review, assessment and next steps"] }) ) }));

const flagshipLessons = [
  "What Is Leadership?", "Leadership Versus Management", "Different Styles of Leadership",
  "Self-Leadership and Personal Responsibility", "Understanding Your Strengths and Development Areas", "Discipline, Integrity and Character",
  "Understanding Transformational Leadership", "Leading Through Vision and Purpose", "Inspiring and Empowering Others",
  "Effective Communication", "Building Trust and Relationships", "Leading by Example",
  "Decision Making and Problem Solving", "Handling Challenges and Conflicts", "Becoming an Agent of Positive Change",
  "Developing Your Personal Leadership Vision", "Creating Your Leadership Development Plan"
];

const languageNames = { en: "English", fr: "Français", es: "Español", pt: "Português" };
const translations = {
  en: {},
  fr: {
    Home:"Accueil", About:"À propos", Contact:"Contact", Dashboard:"Tableau de bord",
    "Student Login":"Connexion étudiant", Administration:"Administration",
    "Sign out":"Déconnexion", "ONE GROUP. THREE COMPLEMENTARY ARMS.":"UN GROUPE. TROIS BRANCHES COMPLÉMENTAIRES.",
    "Building people.":"Former les personnes.", "Transforming communities.":"Transformer les communautés.",
    "Discover CAG":"Découvrir CAG", "OUR STRUCTURE":"NOTRE STRUCTURE", "Our Three Arms":"Nos trois branches",
    "Three complementary areas working toward one shared vision.":"Trois domaines complémentaires au service d'une vision commune.",
    "OUR MANDATE":"NOTRE MISSION", "Get in touch":"Nous contacter", "ABOUT CAG":"À PROPOS DE CAG",
    "A shared vision for lasting impact.":"Une vision commune pour un impact durable.",
    "FOUNDER":"FONDATEUR", "Student Portal":"Portail étudiant",
    "CALS Global Online Academy":"Académie en ligne CALS", "LEARN":"APPRENDRE",
    "BUILD":"CONSTRUIRE", "IMPACT":"IMPACT",     "LEARNING CLASSROOM":"SALLE DE FORMATION",
    "Work through the lessons in order. Your completed lessons are saved to your student account.":"Suivez les leçons dans l’ordre. Vos leçons terminées sont enregistrées dans votre compte étudiant.",
    "Progress:":"Progression :",
    "lessons completed.":"leçons terminées.",
    "Completed ✓":"Terminé ✓",
    "Not completed":"Non terminé",
    "Watch lesson video":"Regarder la vidéo de la leçon",
    "Completed":"Terminé",
    "Mark lesson as complete":"Marquer la leçon comme terminée",
    "No lessons have been published for this course yet. Please check back soon.":"Aucune leçon n’a encore été publiée pour ce cours. Veuillez revenir bientôt.",
    "Final Examination":"Examen final",
    "You have completed all lessons and are ready to take your final examination.":"Vous avez terminé toutes les leçons et pouvez passer votre examen final.",
    "Loading examination...":"Chargement de l’examen...",
    "Start final examination":"Commencer l’examen final",
    "Submit examination":"Soumettre l’examen",
    "Submitting...":"Envoi en cours...",
    "Examination passed!":"Examen réussi !",
    "Examination not passed":"Examen non réussi",
    "Your score:":"Votre note :",
    "Required:":"Note requise :",
    "Certificate code:":"Code du certificat :",
    "Select language":"Choisir la langue",

    "Counselor Awah Group brings together learning, enterprise and community impact through CALS, CARE and CALF.":"Le Counselor Awah Group réunit l’apprentissage, l’entreprise et l’impact communautaire à travers CALS, CARE et CALF.",
    "Raising leaders. Raising entrepreneurs.":"Former des leaders. Former des entrepreneurs.",
    "Raising nation builders.":"Former des bâtisseurs de nations.",
    "Let's start a conversation.":"Commençons une conversation.",
    "CONTACT US":"CONTACTEZ-NOUS",
    "Your name":"Votre nom",
    "Your email":"Votre adresse e-mail",
    "Subject":"Objet",
    "Your message":"Votre message",
    "Send message":"Envoyer le message",
    "Sign in to continue learning, or create a student account.":"Connectez-vous pour poursuivre votre apprentissage ou créer un compte étudiant.",
    "Full name (for new registration)":"Nom complet (pour une nouvelle inscription)",
    "Email address":"Adresse e-mail",
    "Password for sign-in":"Mot de passe de connexion",
    "Sign in":"Se connecter",
    "Request student registration":"Demander une inscription étudiante",
    "Open dashboard":"Ouvrir le tableau de bord",
    "Save password":"Enregistrer le mot de passe",
    "Set your account password":"Définir le mot de passe de votre compte",

    "Unified Department Programmes":"Programmes départementaux unifiés",
    "Each department has one Beginner, Intermediate and Master Class pathway. Each level has one shared examination and one certificate.":"Chaque département propose un parcours Débutant, Intermédiaire et Master Class. Chaque niveau comprend un examen commun et un certificat.",
    "Payment for":"Paiement pour",
    "Send":"Envoyez",
    "Country":"Pays",
    "Transaction reference":"Référence de transaction",
    "Upload receipt or proof of payment":"Téléverser le reçu ou la preuve de paiement",
    "Submit payment for verification":"Soumettre le paiement pour vérification",
    "Cancel":"Annuler",
    "Your payment submissions":"Vos paiements soumis",
    "Awaiting verification":"En attente de vérification",
    "Approved":"Approuvé",
    "Rejected":"Rejeté",
    "No programmes have been released yet.":"Aucun programme n’a encore été publié.",
    "courses in this pathway":"cours dans ce parcours",
    "Pass mark:":"Note de réussite :",
    "Enrol in free programme":"S’inscrire au programme gratuit",
    "Pay and submit receipt":"Payer et envoyer le reçu",
    "My Department Programmes":"Mes programmes départementaux",
    "You have not enrolled in a department programme yet.":"Vous n’êtes encore inscrit à aucun programme départemental.",
    "Learning progress:":"Progression de l’apprentissage :",
    "lessons completed":"leçons terminées",
    "Assignments:":"Devoirs :",
    "approved":"approuvés",
    "Courses and lessons":"Cours et leçons",
    "Open lessons":"Ouvrir les leçons",
    "Shared programme assignments":"Devoirs communs du programme",
    "Submit assignment":"Soumettre le devoir",
    "Resubmit assignment":"Soumettre à nouveau",
    "One general examination":"Un examen général",
    "Open programme examination":"Ouvrir l’examen du programme",
    "Refresh programme status":"Actualiser le statut du programme",
    "Submit general examination":"Soumettre l’examen général",
    "Close examination":"Fermer l’examen",
    "Sign in to view your programme progress.":"Connectez-vous pour consulter votre progression dans le programme.",
    "CONTACT US":"CONTACTEZ-NOUS",
    "Let's start a conversation.":"Commençons une conversation.",
    "Explore":"Explorer",

    "CERTIFICATE OF COURSE COMPLETION":"CERTIFICAT D’ACHÈVEMENT DE FORMATION",
    "This is to certify that":"Il est certifié par la présente que",
    "HAS SUCCESSFULLY COMPLETED A TRAINING COURSE IN":"A TERMINÉ AVEC SUCCÈS UNE FORMATION EN",
    "Having fulfilled the required learning activities, assignments and final examination under the CALS Global Online Academy.":"Ayant satisfait aux activités d’apprentissage, aux devoirs et à l’examen final requis par la CALS Global Online Academy.",
    "FOUNDER & VISIONARY LEADER":"FONDATEUR ET LEADER VISIONNAIRE",
    "THE ACADEMY DIRECTOR":"DIRECTRICE DE L’ACADÉMIE",
    "DATE OF ISSUE:":"DATE DE DÉLIVRANCE :",
    "VERIFICATION CODE:":"CODE DE VÉRIFICATION :",
    "LEARN · LEAD · IMPACT":"APPRENDRE · DIRIGER · AGIR",
    "Download Certificate Image / Save to Gallery":"Télécharger l’image du certificat / Enregistrer dans la galerie",
    "Save Programme Certificate as PDF":"Enregistrer le certificat du programme en PDF",
    "Programme certificate code:":"Code du certificat du programme :",
    "Administrator access required":"Accès administrateur requis",
    "This area is restricted to authorised CAG administrators.":"Cette section est réservée aux administrateurs autorisés de CAG.",
    "Administration Dashboard":"Tableau de bord d’administration",

    "CAG MANAGEMENT":"GESTION CAG",
    "Welcome,":"Bienvenue,",
    "Manage core website records here.":"Gérez ici les principaux éléments du site web.",
    "Overview":"Vue d’ensemble",
    "Registration Requests":"Demandes d’inscription",
    "Students":"Étudiants",
    "Courses":"Cours",
    "Examinations":"Examens",
    "Programmes":"Programmes",
    "Assignments":"Devoirs",
    "Payments":"Paiements",
    "Messages":"Messages",
    "New student registration requests":"Nouvelles demandes d’inscription des étudiants",
    "Review each request before an account is created. Approval sends an email invitation for the student to set their password. After accepting the invitation, the student can sign in and access the learning portal without repeated administrator approval.":"Examinez chaque demande avant la création du compte. L’approbation envoie une invitation par e-mail à l’étudiant pour créer son mot de passe. Après avoir accepté l’invitation, l’étudiant peut accéder au portail sans nouvelle approbation.",
    "Approve & email invitation":"Approuver et envoyer l’invitation",
    "No pending registration requests.":"Aucune demande d’inscription en attente.",
    "Refresh requests":"Actualiser les demandes",
    "Student account approvals":"Approbation des comptes étudiants",
    "Refresh student list":"Actualiser la liste des étudiants",
    "Add a course":"Ajouter un cours",
    "Course title":"Titre du cours",
    "Short course description":"Brève description du cours",
    "Publish programme":"Publier le programme",
    "Unpublish programme":"Dépublier le programme",

    "Counselor Awah Leadership School":"École de leadership Counselor Awah",
    "Counselor Awah Real Estate":"Immobilier Counselor Awah",
    "Counselor Awah Leadership Foundation":"Fondation de leadership Counselor Awah",
    "Impacting Lives is the Mandate.":"Transformer des vies est notre mission.",
    "Comfort at its Peak.":"Le confort à son meilleur.",
    "Empowering Communities.":"Autonomiser les communautés.",
    "Explore":"Explorer",
    "Public speaker, lifestyle entrepreneur and purpose crusader, from the Northwest Region of Cameroon.":"Conférencier, entrepreneur du lifestyle et défenseur de la vocation, originaire de la région du Nord-Ouest du Cameroun.",
    "Building people.":"Former des personnes.",
    "Transforming communities.":"Transformer les communautés.",
    "OUR STRUCTURE":"NOTRE STRUCTURE",
    "OUR MANDATE":"NOTRE MISSION",
    "ABOUT CAG":"À PROPOS DE CAG",
    "A shared vision for lasting impact.":"Une vision commune pour un impact durable.",
    "PROPERTY & REAL ESTATE SERVICES":"SERVICES IMMOBILIERS",
    "Property solutions and real-estate support":"Solutions immobilières et accompagnement",
    "COMMUNITY EMPOWERMENT & SOCIAL IMPACT":"AUTONOMISATION COMMUNAUTAIRE ET IMPACT SOCIAL",
    "Building stronger communities through opportunity":"Renforcer les communautés grâce aux opportunités",
    "What you will learn":"Ce que vous apprendrez",
    "Learning modules":"Modules d’apprentissage",
    "Detailed lesson pathway":"Parcours détaillé des leçons",
    "Assessment and certificate":"Évaluation et certificat",
    "Enrol in this free course":"S’inscrire à ce cours gratuit",
    "Back to CALS":"Retour à CALS",
    "Sign out":"Se déconnecter",
    "My Learning Dashboard":"Mon tableau de bord d’apprentissage",
    "Course enrolments":"Inscriptions aux cours",
    "My Existing Course Enrolments":"Mes inscriptions actuelles aux cours",
    "Open classroom":"Ouvrir la salle de cours",
    "You have not enrolled in a course yet.":"Vous n’êtes encore inscrit à aucun cours.",
    "Account awaiting approval":"Compte en attente d’approbation",
    "Check approval status":"Vérifier le statut d’approbation",
    "Loading your lessons and progress...":"Chargement de vos leçons et de votre progression...",
    "Print / Save Certificate as PDF":"Imprimer / Enregistrer le certificat en PDF",
    "Try again":"Réessayer",
    "Back to Student Dashboard":"Retour au tableau de bord étudiant",
    "Signed in as":"Connecté en tant que",
    "Create a password (at least 8 characters)":"Créer un mot de passe (au moins 8 caractères)",
    "Get in touch":"Contactez-nous",
  },
  es: {
    Home:"Inicio", About:"Acerca de", Contact:"Contacto", Dashboard:"Panel",
    "Student Login":"Acceso de estudiantes", Administration:"Administración",
    "Sign out":"Cerrar sesión", "ONE GROUP. THREE COMPLEMENTARY ARMS.":"UN GRUPO. TRES ÁREAS COMPLEMENTARIAS.",
    "Building people.":"Formando personas.", "Transforming communities.":"Transformando comunidades.",
    "Discover CAG":"Descubrir CAG", "OUR STRUCTURE":"NUESTRA ESTRUCTURA", "Our Three Arms":"Nuestras tres áreas",
    "Three complementary areas working toward one shared vision.":"Tres áreas complementarias que trabajan por una visión compartida.",
    "OUR MANDATE":"NUESTRA MISIÓN", "Get in touch":"Contáctenos", "ABOUT CAG":"SOBRE CAG",
    "A shared vision for lasting impact.":"Una visión compartida para un impacto duradero.",
    "FOUNDER":"FUNDADOR", "Student Portal":"Portal del estudiante",
    "CALS Global Online Academy":"Academia en línea CALS", "LEARN":"APRENDER",
    "BUILD":"CONSTRUIR", "IMPACT":"IMPACTO",     "LEARNING CLASSROOM":"AULA DE APRENDIZAJE",
    "Work through the lessons in order. Your completed lessons are saved to your student account.":"Sigue las lecciones en orden. Las lecciones completadas se guardan en tu cuenta de estudiante.",
    "Progress:":"Progreso:",
    "lessons completed.":"lecciones completadas.",
    "Completed ✓":"Completada ✓",
    "Not completed":"No completada",
    "Watch lesson video":"Ver el vídeo de la lección",
    "Completed":"Completada",
    "Mark lesson as complete":"Marcar la lección como completada",
    "No lessons have been published for this course yet. Please check back soon.":"Todavía no se han publicado lecciones para este curso. Vuelve a consultar pronto.",
    "Final Examination":"Examen final",
    "You have completed all lessons and are ready to take your final examination.":"Has completado todas las lecciones y estás listo para realizar el examen final.",
    "Loading examination...":"Cargando examen...",
    "Start final examination":"Comenzar el examen final",
    "Submit examination":"Enviar examen",
    "Submitting...":"Enviando...",
    "Examination passed!":"¡Examen aprobado!",
    "Examination not passed":"Examen no aprobado",
    "Your score:":"Tu puntuación:",
    "Required:":"Requerido:",
    "Certificate code:":"Código del certificado:",
    "Select language":"Seleccionar idioma",

    "Counselor Awah Group brings together learning, enterprise and community impact through CALS, CARE and CALF.":"Counselor Awah Group reúne educación, emprendimiento e impacto comunitario a través de CALS, CARE y CALF.",
    "Raising leaders. Raising entrepreneurs.":"Formando líderes. Formando emprendedores.",
    "Raising nation builders.":"Formando constructores de naciones.",
    "Let's start a conversation.":"Comencemos una conversación.",
    "CONTACT US":"CONTÁCTENOS",
    "Your name":"Su nombre",
    "Your email":"Su correo electrónico",
    "Subject":"Asunto",
    "Your message":"Su mensaje",
    "Send message":"Enviar mensaje",
    "Sign in to continue learning, or create a student account.":"Inicie sesión para continuar aprendiendo o crear una cuenta de estudiante.",
    "Full name (for new registration)":"Nombre completo (para nuevo registro)",
    "Email address":"Correo electrónico",
    "Password for sign-in":"Contraseña para iniciar sesión",
    "Sign in":"Iniciar sesión",
    "Request student registration":"Solicitar registro de estudiante",
    "Open dashboard":"Abrir panel",
    "Save password":"Guardar contraseña",
    "Set your account password":"Establecer la contraseña de su cuenta",

    "Unified Department Programmes":"Programas departamentales unificados",
    "Each department has one Beginner, Intermediate and Master Class pathway. Each level has one shared examination and one certificate.":"Cada departamento ofrece una ruta de nivel Principiante, Intermedio y Clase Magistral. Cada nivel incluye un examen común y un certificado.",
    "Payment for":"Pago de",
    "Send":"Envíe",
    "Country":"País",
    "Transaction reference":"Referencia de la transacción",
    "Upload receipt or proof of payment":"Subir recibo o comprobante de pago",
    "Submit payment for verification":"Enviar pago para verificación",
    "Cancel":"Cancelar",
    "Your payment submissions":"Sus pagos enviados",
    "Awaiting verification":"Pendiente de verificación",
    "Approved":"Aprobado",
    "Rejected":"Rechazado",
    "No programmes have been released yet.":"Todavía no se han publicado programas.",
    "courses in this pathway":"cursos en esta ruta",
    "Pass mark:":"Nota mínima:",
    "Enrol in free programme":"Inscribirse en el programa gratuito",
    "Pay and submit receipt":"Pagar y enviar comprobante",
    "My Department Programmes":"Mis programas departamentales",
    "You have not enrolled in a department programme yet.":"Todavía no se ha inscrito en ningún programa departamental.",
    "Learning progress:":"Progreso de aprendizaje:",
    "lessons completed":"lecciones completadas",
    "Assignments:":"Tareas:",
    "approved":"aprobadas",
    "Courses and lessons":"Cursos y lecciones",
    "Open lessons":"Abrir lecciones",
    "Shared programme assignments":"Tareas compartidas del programa",
    "Submit assignment":"Enviar tarea",
    "Resubmit assignment":"Volver a enviar tarea",
    "One general examination":"Un examen general",
    "Open programme examination":"Abrir examen del programa",
    "Refresh programme status":"Actualizar estado del programa",
    "Submit general examination":"Enviar examen general",
    "Close examination":"Cerrar examen",
    "Sign in to view your programme progress.":"Inicie sesión para ver su progreso en el programa.",
    "CONTACT US":"CONTÁCTENOS",
    "Let's start a conversation.":"Comencemos una conversación.",
    "Explore":"Explorar",

    "CERTIFICATE OF COURSE COMPLETION":"CERTIFICADO DE FINALIZACIÓN DEL CURSO",
    "This is to certify that":"Se certifica que",
    "HAS SUCCESSFULLY COMPLETED A TRAINING COURSE IN":"HA COMPLETADO SATISFACTORIAMENTE UN CURSO DE FORMACIÓN EN",
    "Having fulfilled the required learning activities, assignments and final examination under the CALS Global Online Academy.":"Habiendo cumplido las actividades de aprendizaje, tareas y examen final requeridos por CALS Global Online Academy.",
    "FOUNDER & VISIONARY LEADER":"FUNDADOR Y LÍDER VISIONARIO",
    "THE ACADEMY DIRECTOR":"DIRECTORA DE LA ACADEMIA",
    "DATE OF ISSUE:":"FECHA DE EMISIÓN:",
    "VERIFICATION CODE:":"CÓDIGO DE VERIFICACIÓN:",
    "LEARN · LEAD · IMPACT":"APRENDER · LIDERAR · IMPACTAR",
    "Download Certificate Image / Save to Gallery":"Descargar imagen del certificado / Guardar en galería",
    "Save Programme Certificate as PDF":"Guardar certificado del programa como PDF",
    "Programme certificate code:":"Código del certificado del programa:",
    "Administrator access required":"Se requiere acceso de administrador",
    "This area is restricted to authorised CAG administrators.":"Esta sección está restringida a los administradores autorizados de CAG.",
    "Administration Dashboard":"Panel de administración",

    "CAG MANAGEMENT":"GESTIÓN DE CAG",
    "Welcome,":"Bienvenido,",
    "Manage core website records here.":"Gestione aquí los principales registros del sitio web.",
    "Overview":"Resumen",
    "Registration Requests":"Solicitudes de registro",
    "Students":"Estudiantes",
    "Courses":"Cursos",
    "Examinations":"Exámenes",
    "Programmes":"Programas",
    "Assignments":"Tareas",
    "Payments":"Pagos",
    "Messages":"Mensajes",
    "New student registration requests":"Nuevas solicitudes de registro de estudiantes",
    "Review each request before an account is created. Approval sends an email invitation for the student to set their password. After accepting the invitation, the student can sign in and access the learning portal without repeated administrator approval.":"Revise cada solicitud antes de crear la cuenta. La aprobación envía una invitación por correo electrónico para que el estudiante cree su contraseña. Después de aceptar la invitación, podrá acceder al portal sin nuevas aprobaciones.",
    "Approve & email invitation":"Aprobar y enviar invitación",
    "No pending registration requests.":"No hay solicitudes de registro pendientes.",
    "Refresh requests":"Actualizar solicitudes",
    "Student account approvals":"Aprobaciones de cuentas de estudiantes",
    "Refresh student list":"Actualizar lista de estudiantes",
    "Add a course":"Añadir un curso",
    "Course title":"Título del curso",
    "Short course description":"Breve descripción del curso",
    "Publish programme":"Publicar programa",
    "Unpublish programme":"Retirar programa",

    "Counselor Awah Leadership School":"Escuela de Liderazgo Counselor Awah",
    "Counselor Awah Real Estate":"Bienes Raíces Counselor Awah",
    "Counselor Awah Leadership Foundation":"Fundación de Liderazgo Counselor Awah",
    "Impacting Lives is the Mandate.":"Transformar vidas es nuestra misión.",
    "Comfort at its Peak.":"Comodidad en su máxima expresión.",
    "Empowering Communities.":"Empoderando comunidades.",
    "Explore":"Explorar",
    "Public speaker, lifestyle entrepreneur and purpose crusader, from the Northwest Region of Cameroon.":"Orador público, emprendedor de estilo de vida y promotor del propósito, de la Región Noroeste de Camerún.",
    "Building people.":"Desarrollando personas.",
    "Transforming communities.":"Transformando comunidades.",
    "OUR STRUCTURE":"NUESTRA ESTRUCTURA",
    "OUR MANDATE":"NUESTRA MISIÓN",
    "ABOUT CAG":"SOBRE CAG",
    "A shared vision for lasting impact.":"Una visión compartida para un impacto duradero.",
    "PROPERTY & REAL ESTATE SERVICES":"SERVICIOS INMOBILIARIOS",
    "Property solutions and real-estate support":"Soluciones inmobiliarias y asistencia",
    "COMMUNITY EMPOWERMENT & SOCIAL IMPACT":"EMPODERAMIENTO COMUNITARIO E IMPACTO SOCIAL",
    "Building stronger communities through opportunity":"Construir comunidades más fuertes mediante oportunidades",
    "What you will learn":"Lo que aprenderá",
    "Learning modules":"Módulos de aprendizaje",
    "Detailed lesson pathway":"Itinerario detallado de lecciones",
    "Assessment and certificate":"Evaluación y certificado",
    "Enrol in this free course":"Inscribirse en este curso gratuito",
    "Back to CALS":"Volver a CALS",
    "Sign out":"Cerrar sesión",
    "My Learning Dashboard":"Mi panel de aprendizaje",
    "Course enrolments":"Inscripciones a cursos",
    "My Existing Course Enrolments":"Mis inscripciones actuales a cursos",
    "Open classroom":"Abrir aula",
    "You have not enrolled in a course yet.":"Todavía no se ha inscrito en ningún curso.",
    "Account awaiting approval":"Cuenta pendiente de aprobación",
    "Check approval status":"Comprobar estado de aprobación",
    "Loading your lessons and progress...":"Cargando sus lecciones y progreso...",
    "Print / Save Certificate as PDF":"Imprimir / Guardar certificado como PDF",
    "Try again":"Intentar de nuevo",
    "Back to Student Dashboard":"Volver al panel del estudiante",
    "Signed in as":"Sesión iniciada como",
    "Create a password (at least 8 characters)":"Crear una contraseña (al menos 8 caracteres)",
    "Get in touch":"Póngase en contacto",
  },
  pt: {
    Home:"Início", About:"Sobre", Contact:"Contacto", Dashboard:"Painel",
    "Student Login":"Acesso do aluno", Administration:"Administração",
    "Sign out":"Terminar sessão", "ONE GROUP. THREE COMPLEMENTARY ARMS.":"UM GRUPO. TRÊS ÁREAS COMPLEMENTARES.",
    "Building people.":"Formar pessoas.", "Transforming communities.":"Transformar comunidades.",
    "Discover CAG":"Conhecer a CAG", "OUR STRUCTURE":"A NOSSA ESTRUTURA", "Our Three Arms":"As nossas três áreas",
    "Three complementary areas working toward one shared vision.":"Três áreas complementares que trabalham por uma visão comum.",
    "OUR MANDATE":"A NOSSA MISSÃO", "Get in touch":"Entre em contacto", "ABOUT CAG":"SOBRE A CAG",
    "A shared vision for lasting impact.":"Uma visão comum para um impacto duradouro.",
    "FOUNDER":"FUNDADOR", "Student Portal":"Portal do aluno",
    "CALS Global Online Academy":"Academia Online CALS", "LEARN":"APRENDER",
    "BUILD":"CONSTRUIR", "IMPACT":"IMPACTO",     "LEARNING CLASSROOM":"SALA DE APRENDIZAGEM",
    "Work through the lessons in order. Your completed lessons are saved to your account.":"Siga as lições pela ordem. As lições concluídas ficam guardadas na sua conta de aluno.",
    "Progress:":"Progresso:",
    "lessons completed.":"lições concluídas.",
    "Completed ✓":"Concluída ✓",
    "Not completed":"Não concluída",
    "Watch lesson video":"Ver vídeo da lição",
    "Completed":"Concluída",
    "Mark lesson as complete":"Marcar lição como concluída",
    "No lessons have been published for this course yet. Please check back soon.":"Ainda não foram publicadas lições para este curso. Consulte novamente em breve.",
    "Final Examination":"Exame final",
    "You have completed all lessons and are ready to take your final examination.":"Concluiu todas as lições e está pronto para realizar o exame final.",
    "Loading examination...":"A carregar o exame...",
    "Start final examination":"Iniciar exame final",
    "Submit examination":"Submeter exame",
    "Submitting...":"A submeter...",
    "Examination passed!":"Exame aprovado!",
    "Examination not passed":"Exame não aprovado",
    "Your score:":"A sua nota:",
    "Required:":"Nota exigida:",
    "Certificate code:":"Código do certificado:",
    "Select language":"Selecionar idioma",

    "Counselor Awah Group brings together learning, enterprise and community impact through CALS, CARE and CALF.":"O Counselor Awah Group reúne aprendizagem, empreendedorismo e impacto comunitário através da CALS, CARE e CALF.",
    "Raising leaders. Raising entrepreneurs.":"Formar líderes. Formar empreendedores.",
    "Raising nation builders.":"Formar construtores de nações.",
    "Let's start a conversation.":"Vamos iniciar uma conversa.",
    "CONTACT US":"CONTACTE-NOS",
    "Your name":"O seu nome",
    "Your email":"O seu e-mail",
    "Subject":"Assunto",
    "Your message":"A sua mensagem",
    "Send message":"Enviar mensagem",
    "Sign in to continue learning, or create a student account.":"Inicie sessão para continuar a aprender ou criar uma conta de aluno.",
    "Full name (for new registration)":"Nome completo (para novo registo)",
    "Email address":"Endereço de e-mail",
    "Password for sign-in":"Palavra-passe para iniciar sessão",
    "Sign in":"Iniciar sessão",
    "Request student registration":"Solicitar registo de aluno",
    "Open dashboard":"Abrir painel",
    "Save password":"Guardar palavra-passe",
    "Set your account password":"Definir a palavra-passe da sua conta",

    "Unified Department Programmes":"Programas departamentais unificados",
    "Each department has one Beginner, Intermediate and Master Class pathway. Each level has one shared examination and one certificate.":"Cada departamento oferece um percurso Iniciante, Intermédio e Master Class. Cada nível inclui um exame comum e um certificado.",
    "Payment for":"Pagamento de",
    "Send":"Envie",
    "Country":"País",
    "Transaction reference":"Referência da transação",
    "Upload receipt or proof of payment":"Carregar recibo ou comprovativo de pagamento",
    "Submit payment for verification":"Enviar pagamento para verificação",
    "Cancel":"Cancelar",
    "Your payment submissions":"Os seus pagamentos enviados",
    "Awaiting verification":"A aguardar verificação",
    "Approved":"Aprovado",
    "Rejected":"Rejeitado",
    "No programmes have been released yet.":"Ainda não foram publicados programas.",
    "courses in this pathway":"cursos neste percurso",
    "Pass mark:":"Nota mínima:",
    "Enrol in free programme":"Inscrever-se no programa gratuito",
    "Pay and submit receipt":"Pagar e enviar comprovativo",
    "My Department Programmes":"Os meus programas departamentais",
    "You have not enrolled in a department programme yet.":"Ainda não está inscrito em nenhum programa departamental.",
    "Learning progress:":"Progresso de aprendizagem:",
    "lessons completed":"lições concluídas",
    "Assignments:":"Trabalhos:",
    "approved":"aprovados",
    "Courses and lessons":"Cursos e lições",
    "Open lessons":"Abrir lições",
    "Shared programme assignments":"Trabalhos partilhados do programa",
    "Submit assignment":"Submeter trabalho",
    "Resubmit assignment":"Submeter novamente",
    "One general examination":"Um exame geral",
    "Open programme examination":"Abrir exame do programa",
    "Refresh programme status":"Atualizar estado do programa",
    "Submit general examination":"Submeter exame geral",
    "Close examination":"Fechar exame",
    "Sign in to view your programme progress.":"Inicie sessão para consultar o progresso no programa.",
    "CONTACT US":"CONTACTE-NOS",
    "Let's start a conversation.":"Vamos iniciar uma conversa.",
    "Explore":"Explorar",

    "CERTIFICATE OF COURSE COMPLETION":"CERTIFICADO DE CONCLUSÃO DO CURSO",
    "This is to certify that":"Certifica-se que",
    "HAS SUCCESSFULLY COMPLETED A TRAINING COURSE IN":"CONCLUIU COM SUCESSO UM CURSO DE FORMAÇÃO EM",
    "Having fulfilled the required learning activities, assignments and final examination under the CALS Global Online Academy.":"Tendo cumprido as atividades de aprendizagem, os trabalhos e o exame final exigidos pela CALS Global Online Academy.",
    "FOUNDER & VISIONARY LEADER":"FUNDADOR E LÍDER VISIONÁRIO",
    "THE ACADEMY DIRECTOR":"DIRETORA DA ACADEMIA",
    "DATE OF ISSUE:":"DATA DE EMISSÃO:",
    "VERIFICATION CODE:":"CÓDIGO DE VERIFICAÇÃO:",
    "LEARN · LEAD · IMPACT":"APRENDER · LIDERAR · IMPACTAR",
    "Download Certificate Image / Save to Gallery":"Descarregar imagem do certificado / Guardar na galeria",
    "Save Programme Certificate as PDF":"Guardar certificado do programa em PDF",
    "Programme certificate code:":"Código do certificado do programa:",
    "Administrator access required":"É necessário acesso de administrador",
    "This area is restricted to authorised CAG administrators.":"Esta área é restrita aos administradores autorizados da CAG.",
    "Administration Dashboard":"Painel de administração",

    "CAG MANAGEMENT":"GESTÃO DA CAG",
    "Welcome,":"Bem-vindo,",
    "Manage core website records here.":"Gira aqui os principais registos do site.",
    "Overview":"Visão geral",
    "Registration Requests":"Pedidos de registo",
    "Students":"Alunos",
    "Courses":"Cursos",
    "Examinations":"Exames",
    "Programmes":"Programas",
    "Assignments":"Trabalhos",
    "Payments":"Pagamentos",
    "Messages":"Mensagens",
    "New student registration requests":"Novos pedidos de registo de alunos",
    "Review each request before an account is created. Approval sends an email invitation for the student to set their password. After accepting the invitation, the student can sign in and access the learning portal without repeated administrator approval.":"Analise cada pedido antes de criar a conta. A aprovação envia um convite por e-mail para o aluno definir a palavra-passe. Depois de aceitar o convite, poderá aceder ao portal sem novas aprovações.",
    "Approve & email invitation":"Aprovar e enviar convite",
    "No pending registration requests.":"Não existem pedidos de registo pendentes.",
    "Refresh requests":"Atualizar pedidos",
    "Student account approvals":"Aprovação de contas de alunos",
    "Refresh student list":"Atualizar lista de alunos",
    "Add a course":"Adicionar um curso",
    "Course title":"Título do curso",
    "Short course description":"Breve descrição do curso",
    "Publish programme":"Publicar programa",
    "Unpublish programme":"Retirar programa",

    "Counselor Awah Leadership School":"Escola de Liderança Counselor Awah",
    "Counselor Awah Real Estate":"Imobiliária Counselor Awah",
    "Counselor Awah Leadership Foundation":"Fundação de Liderança Counselor Awah",
    "Impacting Lives is the Mandate.":"Transformar vidas é a nossa missão.",
    "Comfort at its Peak.":"Conforto no seu melhor.",
    "Empowering Communities.":"Capacitar comunidades.",
    "Explore":"Explorar",
    "Public speaker, lifestyle entrepreneur and purpose crusader, from the Northwest Region of Cameroon.":"Orador público, empreendedor de estilo de vida e defensor do propósito, da Região Noroeste dos Camarões.",
    "Building people.":"Desenvolver pessoas.",
    "Transforming communities.":"Transformar comunidades.",
    "OUR STRUCTURE":"A NOSSA ESTRUTURA",
    "OUR MANDATE":"A NOSSA MISSÃO",
    "ABOUT CAG":"SOBRE A CAG",
    "A shared vision for lasting impact.":"Uma visão partilhada para um impacto duradouro.",
    "PROPERTY & REAL ESTATE SERVICES":"SERVIÇOS IMOBILIÁRIOS",
    "Property solutions and real-estate support":"Soluções imobiliárias e apoio",
    "COMMUNITY EMPOWERMENT & SOCIAL IMPACT":"CAPACITAÇÃO COMUNITÁRIA E IMPACTO SOCIAL",
    "Building stronger communities through opportunity":"Construir comunidades mais fortes através de oportunidades",
    "What you will learn":"O que vai aprender",
    "Learning modules":"Módulos de aprendizagem",
    "Detailed lesson pathway":"Percurso detalhado das lições",
    "Assessment and certificate":"Avaliação e certificado",
    "Enrol in this free course":"Inscrever-se neste curso gratuito",
    "Back to CALS":"Voltar à CALS",
    "Sign out":"Terminar sessão",
    "My Learning Dashboard":"O meu painel de aprendizagem",
    "Course enrolments":"Inscrições em cursos",
    "My Existing Course Enrolments":"As minhas inscrições atuais em cursos",
    "Open classroom":"Abrir sala de aula",
    "You have not enrolled in a course yet.":"Ainda não está inscrito em nenhum curso.",
    "Account awaiting approval":"Conta a aguardar aprovação",
    "Check approval status":"Verificar estado da aprovação",
    "Loading your lessons and progress...":"A carregar as suas lições e o progresso...",
    "Print / Save Certificate as PDF":"Imprimir / Guardar certificado em PDF",
    "Try again":"Tentar novamente",
    "Back to Student Dashboard":"Voltar ao painel do aluno",
    "Signed in as":"Sessão iniciada como",
    "Create a password (at least 8 characters)":"Criar uma palavra-passe (pelo menos 8 caracteres)",
    "Get in touch":"Entre em contacto",
  }
};

function App() {
  const [page, setPage] = useState("Home");
  const [language, setLanguage] = useState(() => {
    try { return localStorage.getItem("cag-language") || "en"; } catch { return "en"; }
  });
  const t = (text) => translations[language]?.[text] || text;
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("Equatorial Guinea");
  const [message, setMessage] = useState("");
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [enrolments, setEnrolments] = useState([]);
  const [learningCourse, setLearningCourse] = useState(null);
  const [courseLessons, setCourseLessons] = useState([]);
  const [lessonCompletions, setLessonCompletions] = useState([]);
  const [learningBusy, setLearningBusy] = useState(false);
  const [activeExam, setActiveExam] = useState(null);
  const [examQuestions, setExamQuestions] = useState([]);
  const [examAnswers, setExamAnswers] = useState({});
  const [examResult, setExamResult] = useState(null);
  const [examStarted, setExamStarted] = useState(false);
  const [examBusy, setExamBusy] = useState(false);
  const [certificateRecord, setCertificateRecord] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = language;
    try { localStorage.setItem("cag-language", language); } catch {}
  }, [language]);

  useEffect(() => {
    if (!supabase) return;
    let alive = true;
    supabase.auth.getSession().then(({ data, error }) => {
      if (alive && !error) setSession(data.session);
    }).catch(() => {});
    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });
    return () => {
      alive = false;
      data.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!supabase || !session?.user?.id) return;
    let active = true;
    (async () => {
      const {data,error}=await supabase.from("student_registration_requests")
        .select("referral_code").eq("auth_user_id",session.user.id).maybeSingle();
      if(!active || error || !data?.referral_code) return;
      const {error:applyError}=await supabase.rpc("apply_cals_referral_code",{p_code:data.referral_code});
      if(applyError && !String(applyError.message||"").toLowerCase().includes("already been recorded")) {
        console.warn("Referral attribution could not be applied:",applyError.message);
      }
    })();
    return ()=>{active=false;};
  }, [session]);

  useEffect(() => {
    if (!supabase || !session?.user?.id) { setProfile(null); setIsAdmin(false); return; }
    let active = true;
    async function checkAdmin() {
      const [profileResult, adminResult] = await Promise.all([
        supabase.from("profiles").select("full_name,role,approved").eq("id", session.user.id).maybeSingle(),
        supabase.rpc("is_admin")
      ]);
      if (!active) return;
      const roleIsAdmin = profileResult.data?.role === "admin";
      const functionIsAdmin = adminResult.data === true;
      setProfile(profileResult.data || (functionIsAdmin ? { full_name: session.user.email, role: "admin", approved: true } : null));
      setIsAdmin(roleIsAdmin || functionIsAdmin);
      if (profileResult.error) console.error("Profile role lookup failed:", profileResult.error);
      if (adminResult.error) console.error("Admin function check failed:", adminResult.error);
    }
    checkAdmin().catch(error => console.error("Profile lookup failed:", error));
    return () => { active = false; };
  }, [session]);

  useEffect(() => {
    if (!supabase) return;
    async function loadPublishedCourses() {
      const { data, error } = await supabase.from("courses")
        .select("id,title,summary,description,category,department,level,fee_type,fee_amount,fee_currency,duration,pass_mark,translations")
        .eq("published", true)
        .order("created_at", { ascending: true });
      if (!error) setCourses(data || []);
      else console.error("Published course loading failed:", error);
    }
    loadPublishedCourses();
  }, []);

  useEffect(() => {
    if (!supabase || !session) {
      setEnrolments([]);
      return;
    }
    supabase.from("enrollments")
      .select("id,status,course_id,courses(title)")
      .eq("student_id", session.user.id)
      .then(({ data, error }) => {
        if (!error) setEnrolments(data || []);
      }).catch(() => {});
  }, [session]);

  useEffect(() => {
    if (!supabase || !session?.user?.id || page !== "Learning Classroom" || !learningCourse?.id) return;
    let active = true;
    async function loadLearningRoom() {
      setLearningBusy(true);
      const [lessonResult, completionResult, examResult, certificateResult] = await Promise.all([
        supabase.from("lessons").select("id,title,content,video_url,position,translations").eq("course_id", learningCourse.id).order("position", { ascending: true }),
        supabase.from("lesson_completions").select("id,lesson_id,completed_at").eq("student_id", session.user.id),
        supabase.from("exams").select("id,title,instructions,published,translations").eq("course_id", learningCourse.id).eq("published", true).limit(1).maybeSingle(),
        supabase.from("certificates").select("certificate_code,issued_at").eq("student_id", session.user.id).eq("course_id", learningCourse.id).maybeSingle()
      ]);
      if (!active) return;
      if (lessonResult.error) setMessage("Lessons could not be loaded: " + lessonResult.error.message);
      else setCourseLessons(lessonResult.data || []);
      if (completionResult.error) setMessage("Learning progress could not be loaded: " + completionResult.error.message);
      else setLessonCompletions(completionResult.data || []);
      if (examResult.error) console.error("Published examination lookup failed:", examResult.error);
      setActiveExam(examResult.data || null);
      setExamQuestions([]); setExamAnswers({}); setExamStarted(false);
      if (certificateResult.error) {
        console.error("Certificate lookup failed:", certificateResult.error);
        setExamResult(null);
        setCertificateRecord(null);
      } else if (certificateResult.data) {
        const { data: studentProfile } = await supabase.from("profiles").select("full_name").eq("id", session.user.id).maybeSingle();
        const { data: courseExam } = await supabase.from("exam_attempts").select("score,exam_id,exams!inner(course_id)").eq("student_id", session.user.id).eq("exams.course_id", learningCourse.id).order("submitted_at", { ascending: false }).limit(1).maybeSingle();
        setCertificateRecord({ ...certificateResult.data, profiles: studentProfile || null, courses: { title: learningCourse.title } });
        setExamResult({ passed: true, score: courseExam?.score ?? 0, pass_mark: learningCourse.pass_mark ?? 70, certificate_code: certificateResult.data.certificate_code });
      } else {
        setExamResult(null);
        setCertificateRecord(null);
      }
      setLearningBusy(false);
    }
    loadLearningRoom().catch(error => { if (active) { setMessage(error.message || "Could not load the learning classroom."); setLearningBusy(false); } });
    return () => { active = false; };
  }, [page, learningCourse, session]);

  const go = (nextPage, course = null) => {
    setPage(nextPage);
    if (course) setSelectedCourse(course);
    setMessage("");
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  async function startFinalExam() {
    if (!activeExam) return;
    setExamBusy(true); setMessage("");
    const { data, error } = await supabase.rpc("get_exam_questions_localized", { p_exam_id: activeExam.id });
    setExamBusy(false);
    if (error) { setMessage("The examination could not be opened: " + error.message); return; }
    setExamQuestions(data || []);
    setExamAnswers({});
    setExamResult(null);
    setExamStarted(true);
  }

  async function submitFinalExam() {
    if (!activeExam || examQuestions.some(q => examAnswers[q.question_id] === undefined)) {
      setMessage("Please answer every question before submitting.");
      return;
    }
    setExamBusy(true); setMessage("");
    const { data, error } = await supabase.rpc("submit_exam_attempt", {
      p_exam_id: activeExam.id,
      p_answers: examAnswers
    });
    setExamBusy(false);
    if (error) { setMessage("Examination submission failed: " + error.message); return; }
    setExamResult(data);
    setExamStarted(false);
    setCertificateRecord(null);
    if (data?.passed && data?.certificate_code) {
      const { data: cert } = await supabase.from("certificates")
        .select("certificate_code,issued_at,profiles(full_name),courses(title)")
        .eq("certificate_code", data.certificate_code).maybeSingle();
      setCertificateRecord(cert || null);
    }
    setMessage(data?.passed ? "Congratulations! You passed and your certificate has been issued." : "You did not reach the pass mark. You may review the lessons and try again.");
  }

  async function markLessonComplete(lessonId) {
    if (!session?.user?.id) return;
    setLearningBusy(true);
    const { error } = await supabase.from("lesson_completions").insert({ student_id: session.user.id, lesson_id: lessonId });
    if (error && error.code !== "23505") setMessage("Could not save lesson progress: " + error.message);
    else {
      const { data, error: reloadError } = await supabase.from("lesson_completions").select("id,lesson_id,completed_at").eq("student_id", session.user.id);
      if (!reloadError) setLessonCompletions(data || []);
      setMessage(error?.code === "23505" ? "This lesson is already marked complete." : "Lesson marked as completed.");
    }
    setLearningBusy(false);
  }

  async function authenticate(kind) {
    if (!supabase) {
      setMessage("The student portal is not connected yet. Please try again later.");
      return;
    }
    if (kind === "signup") {
      if (!name.trim() || !email.trim() || !phone.trim() || !country) {
        setMessage("Please enter your full name and email address.");
        return;
      }
      setMessage("Submitting your registration request...");
      const normalizedEmail = email.trim().toLowerCase();
      const { error } = await supabase.from("student_registration_requests").insert({
        full_name: name.trim(), email: normalizedEmail, phone: phone.trim(), country, referral_code: (document.getElementById("cals-referral-code")?.value || new URLSearchParams(window.location.search).get("ref") || "").trim() || null, status: "pending"
      });
      setMessage(error
        ? (error.code === "23505" ? "A registration request already exists for this email address." : "Registration request could not be submitted: " + error.message)
        : "Your registration request has been sent to the CAG administrator. You will receive an email invitation to create your password after your request is approved.");
      if (!error) { setName(""); setPassword(""); setPhone(""); setCountry("Equatorial Guinea"); }
      return;
    }
    if (!email.trim() || !password) {
      setMessage("Please enter your email address and password.");
      return;
    }
    try {
      const result = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      setMessage(result.error?.message || "You are signed in.");
    } catch (error) {
      setMessage(error.message || "We could not complete that request. Please try again.");
    }
  }

  async function setStudentPassword() {
    if (!supabase || !session) return;
    if (newPassword.length < 8) { setMessage("Please choose a password with at least 8 characters."); return; }
    const {error}=await supabase.auth.updateUser({password:newPassword});
    setMessage(error ? "Password could not be saved: "+error.message : "Your password has been set successfully. You can now sign in with your email and password anytime.");
    if(!error) setNewPassword("");
  }

  async function enrol(courseId) {
    if (!session) { go("Student Login"); return; }
    if (!supabase) { setMessage("The student portal connection is not configured."); return; }
    setMessage("Submitting your enrolment...");
    const { error } = await supabase.from("enrollments").insert({
      student_id: session.user.id, course_id: courseId, status: "active"
    });
    if (error) {
      setMessage(error.code === "23505"
        ? "You are already enrolled in this course. Open your Student Dashboard to continue."
        : "Enrolment could not be completed: " + error.message);
      return;
    }
    const { data, error: refreshError } = await supabase.from("enrollments")
      .select("id,status,courses(title)").eq("student_id", session.user.id);
    if (!refreshError) setEnrolments(data || []);
    setMessage("Congratulations! You are enrolled. Open your Student Dashboard to access your course.");
  }

  async function signOutStudent() {
    if (!supabase) return;
    const { error } = await supabase.auth.signOut();
    if (error) { setMessage("Sign out failed: " + error.message); return; }
    setSession(null);
    setProfile(null);
    setIsAdmin(false);
    setEnrolments([]);
    setMessage("You have signed out successfully.");
    go("Home");
  }

  async function sendContact(event) {
    event.preventDefault();
    if (!supabase) {
      setMessage("The contact form is not connected yet. Please email counselorawah@gmail.com.");
      return;
    }
    const form = new FormData(event.currentTarget);
    const { error } = await supabase.from("contact_messages").insert({
      name: form.get("name"),
      email: form.get("email"),
      subject: form.get("subject"),
      message: form.get("message")
    });
    setMessage(error?.message || "Thank you. Your message has been sent.");
    if (!error) event.currentTarget.reset();
  }

  const currentArm = arms.find((arm) => arm.id === page);
  return (
    <>
      <header>
        <div className="brand" onClick={() => go("Home")} role="button" tabIndex="0">
          <img className="site-brand-logo" src={getCagOfficialLogoUrl()+"?v=brand"} alt="Official Counselor Awah Group logo" onError={e=>{e.currentTarget.style.display="none";}}/>
          <span>COUNSELOR AWAH GROUP
            <small>Raising Leaders. Raising Entrepreneurs. Raising Nation Builders.</small>
          </span>
        </div>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "open" : ""}>
          {["Home", "About", "CALS", "CARE", "CALF", "Contact"].map((item) =>
            <button key={item} onClick={() => go(item)}>{t(item)}</button>
          )}
          <label className="language-picker" aria-label={t("Select language")}>
            <span className="sr-only">{t("Select language")}</span>
            <select value={language} onChange={(event) => {
              const next = event.target.value;
              setLanguage(next);
              try { localStorage.setItem("cag-language", next); } catch {}
              document.documentElement.lang = next;
            }}>
              {Object.entries(languageNames).map(([code, label]) => <option key={code} value={code}>{label}</option>)}
            </select>
          </label>
          <button className="cta" onClick={() => go(session ? "Dashboard" : "Student Login")}>
            {t(session ? "Dashboard" : "Student Login")}
          </button>
          {isAdmin && <button className="cta" onClick={() => go("Administration")}>{t("Administration")}</button>}
          {session && <button className="secondary" onClick={signOutStudent}>{t("Sign out")} <LogOut size={16}/></button>}
        </nav>
      </header>

      {!supabaseConfigured && (
        <div className="config-note"><AlertCircle size={17} />
          The public website is running. The student portal and online contact form will become active after the Supabase connection is configured.
        </div>
      )}

      {page === "Home" && <>
        <section className="hero">
          <label>{t("ONE GROUP. THREE COMPLEMENTARY ARMS.")}</label>
          <h1>{t("Building people.")}<br /><em>{t("Transforming communities.")}</em></h1>
          <p>{t("Counselor Awah Group brings together learning, enterprise and community impact through CALS, CARE and CALF.")}</p>
          <div className="hero-actions">
            <button onClick={() => go("About")}>{t("Discover CAG")} <ChevronRight size={18} /></button>
            <button className="hero-secondary" onClick={() => go("Contact")}>{t("Get in touch")}</button>
          </div>
          <div className="hero-pillars"><span>LEARN</span><i></i><span>EARN</span><i></i><span>IMPACT</span></div>
        </section>

        <section className="wrap home-about">
          <div className="section-heading"><label>ABOUT US</label><h2>One group. A shared purpose. Meaningful impact.</h2></div>
          <p className="home-intro">Counselor Awah Group (CAG) is a founder-established platform initiated by Awah Clinton Akwa. It is being developed as an integrated group bringing together education and skills development, real estate and economic opportunities, and community empowerment.</p>
          <p className="home-intro">CAG is organised around three complementary arms: Counselor Awah Leadership School (CALS), Counselor Awah Real Estate (CARE), and Counselor Awah Leadership Foundation (CALF). Each arm has a distinct area of focus while contributing to the wider purpose of developing people, creating opportunities and supporting positive community transformation.</p>
          <div className="founder-card"><div className="founder-mark">CA</div><div><label>FOUNDER & INITIATOR</label><h2>Awah Clinton Akwa</h2><p>Public speaker | Lifestyle Entrepreneur | Purpose Crusader</p></div></div>
        </section>

        <section className="wrap home-arms">
          <div className="section-heading"><label>{t("OUR STRUCTURE")}</label><h2>{t("Our Three Arms")}</h2>
            <p>{t("Three complementary areas working toward one shared vision.")}</p></div>
          <div className="grid">{arms.map((arm) => <Arm key={arm.id} arm={arm} go={go} language={language} />)}</div>
        </section>

        <section className="home-purpose">
          <div className="purpose-card"><label>OUR VISION</label><h2>To become an internationally recognised platform for raising transformational leaders, developing entrepreneurs, creating opportunities and empowering communities.</h2></div>
          <div className="purpose-card"><label>OUR MISSION</label><p>To develop people, create opportunities and contribute to community transformation through leadership education, practical skills development, entrepreneurship, real estate initiatives, mentorship and community-focused programmes.</p></div>
        </section>

        <section className="wrap home-philosophy">
          <div className="section-heading"><label>GROUP MOTTO & PHILOSOPHY</label><h2>Raising Leaders. Raising Entrepreneurs. Raising Nation Builders.</h2></div>
          <p>CAG is founded on the belief that empowered people can create positive change in their families, workplaces and communities. The Group's philosophy places value on learning, responsible leadership, enterprise, collaboration and service.</p>
        </section>

        <section className="wrap home-values">
          <div className="section-heading"><label>WHAT GUIDES US</label><h2>Our Core Values</h2><p>The principles that shape how we learn, lead, serve and grow.</p></div>
          <div className="values-grid">
            <article className="value-card"><span>01</span><h3>Excellence</h3><p>Striving for quality, professionalism and continuous improvement.</p></article>
            <article className="value-card"><span>02</span><h3>Innovation</h3><p>Welcoming creative ideas and practical solutions to solve real-world problems.</p></article>
            <article className="value-card"><span>03</span><h3>Compassion</h3><p>Showing concern, respect and care for people and communities.</p></article>
            <article className="value-card"><span>04</span><h3>Integrity</h3><p>Living our values and leading with character.</p></article>
          </div>
        </section>

        <section className="mission-band">
          <label>OUR SHARED COMMITMENT</label><h2>Raising leaders. Raising entrepreneurs.<br />Raising nation builders.</h2>
          <p>Developing people. Creating opportunities. Transforming communities.</p>
          <button onClick={() => go("Contact")}>{t("Get in touch")} <ChevronRight size={18} /></button>
        </section>
      </>}

      {page === "About" && <section className="wrap inner-page">
        <label>{t("ABOUT CAG")}</label><h1>{t("A shared vision for lasting impact.")}</h1>
        <p className="lead dark">Counselor Awah Group is a founder-established initiative bringing together leadership education, real-estate enterprise and community-focused social impact.</p>
        <div className="founder-card"><div className="founder-mark">CA</div><div><label>{t("FOUNDER")}</label><h2>Awah Clinton Akwa</h2>
          <p>{t("Public speaker, lifestyle entrepreneur and purpose crusader, from the Northwest Region of Cameroon.")}</p></div></div>
        <h2>{t("Our Three Arms")}</h2><div className="grid">{arms.map((arm) => <Arm key={arm.id} arm={arm} go={go} />)}</div>
      </section>}

      {currentArm && <section className="wrap inner-page">
        <label>{currentArm.id} / {currentArm.tag}</label>
        <h1>{t(currentArm.name)}</h1>
        <p className="lead dark">{currentArm.desc}</p>
        <h2 className="arm-slogan">{t(currentArm.slogan)}</h2>
        {page === "CALS" ? <>
          <div className="portal-callout"><GraduationCap size={34} /><div><h3>CALS Global Online Academy</h3>
            <p>Free and paid learning programmes designed to develop capable, confident and responsible people.</p></div>
            <button onClick={() => go(session ? "Dashboard" : "Student Login")}>{t("Student Portal")}</button></div>
          <div className="notice"><b>How learning works:</b> Learners can explore the course catalogue. Free-course access and paid-course enrolment will be activated as the student platform and payment verification workflow are completed. Certificates are intended for learners who complete the required lessons and pass the course assessment.</div>
          <ProgrammeCatalogue session={session} language={language} onLogin={()=>go("Student Login")}/>
          <div className="notice"><b>One pathway, one qualification.</b> Each department's Beginner, Intermediate and Master Class levels are designed as unified programmes. All included courses, shared assignments, one general examination and one level certificate belong to that programme. Individual legacy course records are retained privately to protect existing learning history and certificates.</div>
        </> : page === "CARE" ? <>
          <div className="section-heading"><label>{t("PROPERTY & REAL ESTATE SERVICES")}</label><h2>{t("Property solutions and real-estate support")}</h2><p>CARE is being developed to connect clients with property information and real-estate services. Availability, ownership and transaction details must be verified before any commitment.</p></div>
          <div className="service-grid">{[
            ["Property Sales", "Enquiries and support for people interested in buying residential or commercial property."],
            ["House & Apartment Rentals", "Rental enquiries and assistance identifying suitable accommodation."],
            ["Land Sales & Acquisition", "Initial enquiries relating to land opportunities, subject to title and legal due diligence."],
            ["Property Management", "Enquiries about property oversight, tenant coordination and maintenance support."],
            ["Real Estate Investment", "General information and discussions about property investment considerations and risks."],
            ["Property Marketing", "A channel for owners and authorised representatives to enquire about listing properties."]
          ].map(([title,desc]) => <article className="service-card" key={title}><Building2/><h3>{title}</h3><p>{desc}</p></article>)}</div>
          <div className="notice"><b>Property listings:</b> Verified property listings will be published here as they become available. No property is currently being advertised as available through this page. CARE does not guarantee title, returns or transaction outcomes; independent legal and ownership checks are essential.</div>
          <div className="arm-detail"><h3>Looking to buy, rent, sell or manage a property?</h3><p>Send an enquiry with the location, property type and service you need.</p><button onClick={() => go("Contact")}>Make a property enquiry</button></div>
        </> : <>
          <div className="section-heading"><label>{t("COMMUNITY EMPOWERMENT & SOCIAL IMPACT")}</label><h2>{t("Building stronger communities through opportunity")}</h2><p>CALF focuses on initiatives that support learning, leadership, youth development and practical community progress.</p></div>
          <div className="service-grid">{[
            ["Youth Empowerment", "Leadership, life skills and personal development activities that help young people prepare for positive participation in society."],
            ["Education Support", "Initiatives that encourage access to learning resources, educational guidance and scholarship information when available."],
            ["Community Outreach", "Community-focused activities shaped by local needs, consultation and responsible delivery."],
            ["Mentorship & Guidance", "Opportunities for learners and young people to connect with mentors and positive role models."],
            ["Leadership Awareness", "Workshops and campaigns promoting integrity, service, responsibility and constructive citizenship."],
            ["Volunteer Engagement", "A pathway for people who wish to contribute time, skills or professional support to approved initiatives."]
          ].map(([title,desc]) => <article className="service-card" key={title}><HeartHandshake/><h3>{title}</h3><p>{desc}</p></article>)}</div>
          <h2>Our programme approach</h2><ol className="approach-list"><li>Identify a community need and consult relevant stakeholders.</li><li>Define objectives, beneficiaries, resources and safeguarding measures.</li><li>Deliver activities responsibly with suitable partners and permissions.</li><li>Document outcomes and share transparent project updates.</li></ol>
          <div className="notice"><b>Projects and donations:</b> Specific projects, fundraising channels and donation options will be published only when formally approved and operational. CALF is part of a founder-established initiative and is not presented as a registered charity or government-endorsed organisation.</div>
          <div className="arm-detail"><h3>Volunteer or propose a community initiative</h3><p>Tell us about your skills, interests or community idea.</p><button onClick={() => go("Contact")}>Contact CALF</button></div>
        </>}
      </section>}

      {page === "Course Details" && selectedCourse && <section className="wrap inner-page">
        <label>CALS GLOBAL ONLINE ACADEMY / COURSE DETAILS</label><h1>{selectedCourse.title}</h1>
        <p className="lead dark">{selectedCourse.summary || selectedCourse.description}</p>
        <div className="course-meta"><span className="badge level">{selectedCourse.level || "Beginner"}</span><span className={(selectedCourse.fee_type || selectedCourse.feeType) === "Free" ? "badge free" : "badge paid"}>{selectedCourse.fee_type || selectedCourse.feeType || "Paid"}</span><span>{selectedCourse.duration || "Duration to be announced"}</span><span>{selectedCourse.department || selectedCourse.category || "CALS"}</span></div>
        <h2>{t("What you will learn")}</h2><p>Build practical knowledge through guided lessons, examples, reflection and activities. The course is designed to connect learning with real-life situations and responsible action.</p>
        <h2>{t("Learning modules")}</h2>
        {Array.isArray(selectedCourse.modules) && selectedCourse.modules.length
          ? <ol className="approach-list">{selectedCourse.modules.map((m, i) => <li key={i}>{m}</li>)}</ol>
          : <p>Course lessons will be available in the student learning area after enrolment.</p>}
        {selectedCourse.title === "Foundations of Transformational Leadership" && <><h2>{t("Detailed lesson pathway")}</h2><ol className="lesson-list">{flagshipLessons.map((lesson,i)=><li key={lesson}>Lesson {i+1}: {lesson}</li>)}</ol></>}
        <h2>{t("Assessment and certificate")}</h2><p>Assessment may include quizzes, practical assignments, a final examination and a course project, as specified in the course learning area. Certificates are issued only after course requirements and passing criteria have been met and verified.</p>
        <div className="notice">Course enrolment, lessons, examinations, payment processing and automatic certificate issuance are being implemented in stages. This page is the published course catalogue, not confirmation that online enrolment or payment is active.</div>
        {(selectedCourse.fee_type || selectedCourse.feeType) === "Free"
          ? <button onClick={() => session ? enrol(selectedCourse.id) : go("Student Login")}>{t("Enrol in this free course")}</button>
          : <button onClick={() => go(session ? "Dashboard" : "Student Login")}>Sign in for paid-course payment instructions</button>}
        {message && <p className="message" role="status">{message}</p>}
        <button className="secondary" onClick={() => go("CALS")}>{t("Back to CALS")}</button>
      </section>}

      {page === "Student Login" && <section className="auth">
        <label>CALS GLOBAL ONLINE ACADEMY</label><h1>Student Portal</h1>
        {session ? <><p>{t("Signed in as")} {session.user.email}</p>
          <button onClick={() => go("Dashboard")}>{t("Open dashboard")}</button>
          <button className="secondary" onClick={signOutStudent}>{t("Sign out")} <LogOut size={17} /></button>
          <div className="notice" style={{marginTop:"18px",textAlign:"left"}}><h3>{t("Set your account password")}</h3><p>After your registration is approved and you accept the email invitation, create your password here. You will then be able to sign in and return to your learning programme anytime.</p><input type="password" autoComplete="new-password" placeholder={t("Create a password (at least 8 characters)")} value={newPassword} onChange={e=>setNewPassword(e.target.value)}/><button onClick={setStudentPassword}>{t("Save password")}</button></div>
        </> : <>
          <p className="muted">{t("Sign in to continue learning, or create a student account.")}</p>
          <input placeholder={t("Full name (for new registration)")} value={name} onChange={(e) => setName(e.target.value)} />
          <input type="email" placeholder={t("Email address")} value={email} onChange={(e) => setEmail(e.target.value)} />
          <input type="tel" placeholder="Phone number (include country code)" value={phone} onChange={e=>setPhone(e.target.value)} required />
          <input placeholder="Referral code (optional)" defaultValue={new URLSearchParams(window.location.search).get("ref") || ""} id="cals-referral-code"/><label>Country</label><select value={country} onChange={e=>setCountry(e.target.value)}><option>Equatorial Guinea</option><option>Cameroon</option><option>Nigeria</option><option>Other</option></select>
          <input type="password" placeholder={t("Password for sign-in")} value={password} onChange={(e) => setPassword(e.target.value)} />
          <small>Registration requests do not require a password. Create one after the administrator approves your request and emails your invitation.</small>
          <button onClick={() => authenticate("login")}>{t("Sign in")} <LogIn size={17} /></button>
          <button className="secondary" onClick={() => authenticate("signup")}>{t("Request student registration")}</button>
          <small>New registrations are reviewed by an administrator first. You will receive an email invitation to create your password only after approval.</small>
        </>}
        {message && <p className="message">{message}</p>}
      </section>}

      {page === "Administration" && <AdminPanel session={session} profile={isAdmin ? { ...profile, role: "admin" } : profile} language={language} />}

      {page === "Learning Classroom" && learningCourse && <section className="wrap inner-page">
        <label>CALS GLOBAL ONLINE ACADEMY / {t("LEARNING CLASSROOM")}</label>
        <h1>{learningCourse.translations?.[language]?.title || learningCourse.title}</h1>
        <p className="lead dark">{t("Work through the lessons in order. Your completed lessons are saved to your student account.")}</p>
        {learningBusy && <p className="message">{t("Loading your lessons and progress...")}</p>}
        <div className="notice"><b>{t("Progress:")}</b> {lessonCompletions.filter(item => courseLessons.some(lesson => lesson.id === item.lesson_id)).length} of {courseLessons.length} {t("lessons completed.")}</div>
        {courseLessons.length ? courseLessons.map((lesson, index) => {
          const completed = lessonCompletions.some(item => item.lesson_id === lesson.id);
          return <article className="course" key={lesson.id} style={{display:"block", marginBottom:"16px"}}>
            <div style={{display:"flex",justifyContent:"space-between",gap:"12px",alignItems:"center"}}><h3>Lesson {lesson.position || index + 1}: {lesson.translations?.[language]?.title || lesson.title}</h3><span>{completed ? t("Completed ✓") : t("Not completed")}</span></div>
            {lesson.content && <div style={{whiteSpace:"pre-wrap",lineHeight:1.7}}>{lesson.translations?.[language]?.content || lesson.content}</div>}
            {lesson.video_url && <p><a href={lesson.video_url} target="_blank" rel="noreferrer">{t("Watch lesson video")}</a></p>}
            <button disabled={completed || learningBusy} onClick={() => markLessonComplete(lesson.id)}>{completed ? t("Completed") : t("Mark lesson as complete")}</button>
          </article>;
        }) : (!learningBusy && <p className="notice">{t("No lessons have been published for this course yet. Please check back soon.")}</p>)}
        {activeExam && courseLessons.length > 0 && lessonCompletions.filter(item => courseLessons.some(lesson => lesson.id === item.lesson_id)).length === courseLessons.length && !examStarted && !examResult && <article className="course" style={{display:"block",marginTop:"24px"}}>
          <h2>{t("Final Examination")}</h2><p>{activeExam.translations?.[language]?.instructions || activeExam.instructions || t("You have completed all lessons and are ready to take your final examination.")}</p>
          <button disabled={examBusy} onClick={startFinalExam}>{examBusy ? t("Loading examination...") : t("Start final examination")}</button>
        </article>}
        {examStarted && <article className="course" style={{display:"block",marginTop:"24px"}}>
          <h2>{activeExam?.translations?.[language]?.title || activeExam?.title || "Final Examination"}</h2>
          {examQuestions.map((q,index)=><div key={q.question_id} style={{marginBottom:"22px"}}>
            <h3>{index+1}. {q.translations?.[language]?.question || q.question_text} <small>({q.points} point{q.points===1?"":"s"})</small></h3>
            {(Array.isArray(q.translations?.[language]?.options)?q.translations[language].options:(Array.isArray(q.options)?q.options:[])).map((option,optionIndex)=><label key={optionIndex} style={{display:"flex",gap:"10px",alignItems:"center",margin:"10px 0"}}>
              <input type="radio" name={q.question_id} checked={String(examAnswers[q.question_id])===String(optionIndex)} onChange={()=>setExamAnswers(prev=>({...prev,[q.question_id]:optionIndex}))}/>
              <span>{String(option)}</span>
            </label>)}
          </div>)}
          <button disabled={examBusy || examQuestions.length===0} onClick={submitFinalExam}>{examBusy?t("Submitting..."):t("Submit examination")}</button>
        </article>}
        {examResult && <article className="notice" style={{marginTop:"20px"}}>
          <h2>{examResult.passed ? t("Examination passed!") : t("Examination not passed")}</h2>
          <p>{t("Your score:")} <b>{examResult.score}%</b> · {t("Required:")} {examResult.pass_mark}%</p>
          {examResult.passed && <>
            <p>{t("Certificate code:")} <b>{examResult.certificate_code || "Issued"}</b></p>
            <article id="cals-certificate" className="cals-certificate">
              <div className="certificate-inner">
                <div className="certificate-topline"><span>COUNSELOR AWAH GROUP</span><span> CAG · CALS GLOBAL ONLINE ACADEMY</span></div>
                <div className="certificate-emblem">{getCagOfficialLogoUrl() ? <img src={getCagOfficialLogoUrl()} alt="Official CAG logo" onError={e=>{e.currentTarget.style.display="none";e.currentTarget.parentElement.textContent="CAG";}}/> : "CAG"}</div>
                <p className="certificate-kicker">PROUDLY RECOGNISES ACHIEVEMENT</p>
                <h2 className="certificate-title">CERTIFICATE <span>OF COMPLETION</span></h2>
                <div className="certificate-rule"><i /></div>
                <p className="certificate-presented">This certificate is proudly presented to</p>
                <h1 className="certificate-recipient">{certificateRecord?.profiles?.full_name || profile?.full_name || session?.user?.email || "Successful Learner"}</h1>
                <p className="certificate-description">In recognition of successfully completing the course</p>
                <h2 className="certificate-course">{learningCourse?.translations?.[language]?.title || certificateRecord?.courses?.title || learningCourse?.title || "CALS Global Online Academy"}</h2>
                <p className="certificate-description">and passing the final examination with a score of <strong>{examResult.score}%</strong>.</p>
                <div className="certificate-footer">
                  <div className="certificate-date"><strong>{certificateRecord?.issued_at ? new Date(certificateRecord.issued_at).toLocaleDateString() : new Date().toLocaleDateString()}</strong><span>DATE OF ISSUE</span></div>
                  <div className="certificate-seal"><span>★</span><small>CALS<br/>ACHIEVEMENT</small></div>
                  <div className="certificate-signature"><strong>Awah Clinton Akwa</strong><span>{t("FOUNDER & VISIONARY LEADER")}</span></div>
                </div>
                <div className="certificate-bottomline"><span>Certificate ID: <strong>{examResult.certificate_code}</strong></span><span>{t("LEARN · LEAD · IMPACT")}</span></div>
              </div>
            </article>
            <button className="cta certificate-print-button" type="button" onClick={()=>window.print()}>{t("Print / Save Certificate as PDF")}</button>
          </>}
          {!examResult.passed && <button onClick={()=>{setExamResult(null);setExamAnswers({});startFinalExam();}}>{t("Try again")}</button>}
        </article>}
        {message && <p className="message" role="status">{message}</p>}
        <button className="secondary" onClick={() => go("Dashboard")}>{t("Back to Student Dashboard")}</button>
      </section>}

      {page === "Dashboard" && <section className="wrap inner-page">
        <label>{t("CALS STUDENT PORTAL")}</label><h1>{t("My Learning Dashboard")}</h1>
        {!session ? <button onClick={() => go("Student Login")}>Sign in first</button> : <>
          <p>{session.user.email}</p>
          <button className="secondary" onClick={signOutStudent}>Sign out <LogOut size={17}/></button>
          {profile?.role==="admin" || profile?.approved ? <>          <div className="stats">
            <article><GraduationCap /><h3>{enrolments.length}</h3><p>{t("Course enrolments")}</p></article>
            <article><BookOpen /><h3>Learning</h3><p>Lessons and progress will appear here.</p></article>
            <article><b className="medal">★</b><h3>Certificates</h3><p>Certificates after course completion and passing exams.</p></article>
          </div>
          {profile?.role==="student" && <ReferralWallet session={session}/>}<ProgrammeStudentArea session={session} language={language} go={go} openLearning={(course)=>{setLearningCourse(course);setCourseLessons([]);setLessonCompletions([]);go("Learning Classroom");}}/>
          <h2>{t("My Existing Course Enrolments")}</h2>
          {enrolments.length ? enrolments.map((item) => <article className="course" key={item.id}>
            <div><b>{item.courses?.title || "Course"}</b><p>{item.status}</p></div>
            <button onClick={() => { setLearningCourse({ id: item.course_id, title: item.courses?.title || "Course" }); setCourseLessons([]); setLessonCompletions([]); go("Learning Classroom"); }}>{t("Open classroom")}</button>
          </article>) : <p className="muted">{t("You have not enrolled in a course yet.")}</p>}
</> : <div className="notice"><h3>{t("Account awaiting approval")}</h3><p>Your registration has been received. A CAG administrator must approve your student account before you can access lessons, assignments, examinations or certificates. Please check again later.</p><button className="secondary" onClick={()=>window.location.reload()}>{t("Check approval status")}</button></div>}
        </>}
      </section>}

      {page === "Contact" && <section className="wrap inner-page">
        <label>{t("CONTACT US")}</label><h1>{t("Let's start a conversation.")}</h1>
        <div className="contact">
          <div className="contact-details">
            <p><Mail /> <a href="mailto:counselorawah@gmail.com">counselorawah@gmail.com</a></p>
            <p><Phone /> <a href="tel:+237653702005">+237 653 702 005</a></p>
            <p><Phone /> <a href="tel:+240555536051">+240 555 536 051</a></p>
            <p>Social platforms: Awah Clinton Akwa / CALS.global</p>
          </div>
          <form onSubmit={sendContact}>
            <input name="name" placeholder={t("Your name")} required />
            <input name="email" type="email" placeholder={t("Your email")} required />
            <input name="subject" placeholder={t("Subject")} />
            <textarea name="message" placeholder={t("Your message")} required />
            <button type="submit">{t("Send message")}</button>
            {message && <p className="message">{message}</p>}
          </form>
        </div>
      </section>}

      <footer><b>COUNSELOR AWAH GROUP</b>
        <p>Raising Leaders. Raising Entrepreneurs. Raising Nation Builders.</p>
        <small>© {new Date().getFullYear()} CAG. All rights reserved.</small>
      </footer>
    </>
  );
}



function formatCommissionTotals(rows, predicate) {
  const totals = {};
  rows.filter(predicate).forEach((row) => {
    const currency = (row.currency || "XAF").toUpperCase();
    totals[currency] = (totals[currency] || 0) + Number(row.commission_amount || 0);
  });
  return Object.entries(totals).map(([currency, amount]) => amount.toLocaleString() + " " + currency).join(" · ") || "0";
}

function ReferralWallet({ session }) {
  const [profile,setProfile]=useState(null),[referrals,setReferrals]=useState([]),[commissions,setCommissions]=useState([]);
  const [careLeads,setCareLeads]=useState([]),[careCommissions,setCareCommissions]=useState([]);
  const [form,setForm]=useState({client_name:"",client_email:"",client_phone:"",service_type:"Property rental",property_location:"",notes:"",client_consent:false});
  const [note,setNote]=useState(""),[busy,setBusy]=useState(false);
  const load=async()=>{
    const [p,r,c,cr,cc]=await Promise.all([
      supabase.from("profiles").select("referral_code,country").eq("id",session.user.id).maybeSingle(),
      supabase.from("student_referrals").select("id,referred_student_id,created_at").eq("referrer_student_id",session.user.id).order("created_at",{ascending:false}),
      supabase.from("referral_commissions").select("id,payment_amount,commission_amount,currency,status,created_at,programme_id,paid_at,payout_method,payout_reference").eq("referrer_student_id",session.user.id).order("created_at",{ascending:false}),
      supabase.from("care_student_referrals").select("id,client_name,service_type,property_location,status,created_at,admin_note").eq("referrer_student_id",session.user.id).order("created_at",{ascending:false}),
      supabase.from("care_referral_commissions").select("id,collected_service_fee,commission_rate,commission_amount,currency,status,created_at,paid_at,payout_method,payout_reference,care_referral_id").eq("referrer_student_id",session.user.id).order("created_at",{ascending:false})
    ]);
    setProfile(p.data||null);setReferrals(r.data||[]);setCommissions(c.data||[]);setCareLeads(cr.data||[]);setCareCommissions(cc.data||[]);
    const errs=[p.error,r.error,c.error,cr.error,cc.error].filter(Boolean);
    if(errs.length)setNote("Some earnings information could not be loaded: "+errs[0].message);
  };
  useEffect(()=>{load();},[session.user.id]);
  const totals=(rows,predicate)=>formatCommissionTotals(rows,predicate);
  const combined=[...commissions,...careCommissions];
  const copy=async()=>{const link=window.location.origin+"/?ref="+encodeURIComponent(profile?.referral_code||"");try{await navigator.clipboard.writeText(link);setNote("Your CAG referral link has been copied.");}catch{setNote(link);}};
  async function submitCareReferral(e){
    e.preventDefault();
    if(!form.client_consent){setNote("Please confirm that the client has agreed to have their details shared with CARE.");return;}
    setBusy(true);setNote("");
    const payload={...form,referrer_student_id:session.user.id,referral_code:profile?.referral_code};
    const {error}=await supabase.from("care_student_referrals").insert(payload);
    setBusy(false);
    if(error){setNote("CARE referral could not be submitted: "+error.message);return;}
    setForm({client_name:"",client_email:"",client_phone:"",service_type:"Property rental",property_location:"",notes:"",client_consent:false});
    setNote("Your CARE referral has been submitted for administrator review.");
    await load();
  }
  return <section className="referral-wallet">
    <div className="section-heading"><label>CAG STUDENT EARNINGS</label><h2>One Earnings Portal · Multiple Income Streams</h2><p>Learn. Earn. Build. Impact. Use your existing CAG referral identity for CALS programme referrals and CARE property referrals. Commissions are verified by the administration and paid manually.</p></div>
    <div className="cards">
      <article className="card"><h3>Your CAG referral code</h3><strong style={{fontSize:22}}>{profile?.referral_code||"Loading..."}</strong><button type="button" onClick={copy}>Copy referral link</button></article>
      <article className="card"><h3>Combined commissions earned</h3><strong>{totals(combined,c=>c.status==="earned"||c.status==="paid")}</strong></article>
      <article className="card"><h3>Already paid</h3><strong>{totals(combined,c=>c.status==="paid")}</strong></article>
      <article className="card"><h3>Outstanding</h3><strong>{totals(combined,c=>c.status==="earned")}</strong></article>
    </div>
    <div className="notice"><b>Separate records, one overview:</b> CALS and CARE commissions remain separately recorded and identifiable. Combined totals are displayed here for convenience.</div>
    <h3>CALS Global Academy referrals</h3>
    <p>Earn 10% when a referred student makes a verified Intermediate or Master Class payment. Beginner enrolments do not qualify.</p>
    <div className="cards">
      <article className="card"><h4>Students referred</h4><strong>{referrals.length}</strong></article>
      <article className="card"><h4>CALS earned</h4><strong>{totals(commissions,c=>c.status==="earned"||c.status==="paid")}</strong></article>
      <article className="card"><h4>CALS outstanding</h4><strong>{totals(commissions,c=>c.status==="earned")}</strong></article>
    </div>
    <h4>CALS commission history</h4>
    <div className="student-table-wrap"><table className="student-directory-table"><thead><tr><th>Date</th><th>Tuition amount</th><th>Commission</th><th>Status</th><th>Date paid</th><th>Method</th></tr></thead><tbody>
      {commissions.map(c=><tr key={c.id}><td>{new Date(c.created_at).toLocaleDateString()}</td><td>{Number(c.payment_amount).toLocaleString()} {c.currency}</td><td>{Number(c.commission_amount).toLocaleString()} {c.currency}</td><td>{c.status==="earned"?"Earned — awaiting payment":c.status==="paid"?"Paid":c.status}</td><td>{c.paid_at?new Date(c.paid_at).toLocaleDateString():"—"}</td><td>{c.payout_method||"—"}</td></tr>)}
      {!commissions.length&&<tr><td colSpan="6">No CALS commissions earned yet.</td></tr>}
    </tbody></table></div>
    <h3>CARE Student Property Ambassador referrals</h3>
    <p>Introduce genuine clients who need property rentals, sales or property management. CARE verifies the transaction and must receive its service fee before your 10% commission is recorded.</p>
    <form className="programme-card" onSubmit={submitCareReferral}>
      <h4>Submit a CARE property referral</h4>
      <label>Client full name<input required minLength="2" maxLength="120" value={form.client_name} onChange={e=>setForm(v=>({...v,client_name:e.target.value}))}/></label>
      <label>Client phone number<input required value={form.client_phone} onChange={e=>setForm(v=>({...v,client_phone:e.target.value}))}/></label>
      <label>Client email (optional)<input type="email" value={form.client_email} onChange={e=>setForm(v=>({...v,client_email:e.target.value}))}/></label>
      <label>Service required<select value={form.service_type} onChange={e=>setForm(v=>({...v,service_type:e.target.value}))}><option>Property rental</option><option>Property sale</option><option>Property management</option></select></label>
      <label>Property location / area<input required value={form.property_location} onChange={e=>setForm(v=>({...v,property_location:e.target.value}))}/></label>
      <label>Additional details (optional)<textarea rows="3" value={form.notes} onChange={e=>setForm(v=>({...v,notes:e.target.value}))}/></label>
      <label className="checkbox-label"><input type="checkbox" checked={form.client_consent} onChange={e=>setForm(v=>({...v,client_consent:e.target.checked}))}/> I confirm the client has agreed that I may share these details with CARE for follow-up.</label>
      <button type="submit" disabled={busy||!profile?.referral_code}>{busy?"Submitting...":"Submit CARE referral"}</button>
    </form>
    <h4>My CARE referrals</h4>
    <div className="student-table-wrap"><table className="student-directory-table"><thead><tr><th>Client</th><th>Service</th><th>Location</th><th>Date submitted</th><th>Status</th><th>Administrator update</th><th>Commission</th></tr></thead><tbody>
      {careLeads.map(row=>{const commission=careCommissions.find(c=>c.care_referral_id===row.id);return <tr key={row.id}><td>{row.client_name}</td><td>{row.service_type}</td><td>{row.property_location}</td><td>{new Date(row.created_at).toLocaleDateString()}</td><td>{row.status}</td><td>{row.admin_note||"No update yet"}</td><td>{commission?Number(commission.commission_amount).toLocaleString()+" "+commission.currency:row.status==="converted"?"Awaiting verified service-fee record":"Pending eligibility"}</td></tr>;})}
      {!careLeads.length&&<tr><td colSpan="7">You have not submitted any CARE referrals yet.</td></tr>}
    </tbody></table></div>
    <h4>CARE commission history</h4>
    <div className="student-table-wrap"><table className="student-directory-table"><thead><tr><th>Date</th><th>CARE service fee received</th><th>Commission (10%)</th><th>Status</th><th>Date paid</th><th>Method</th></tr></thead><tbody>
      {careCommissions.map(c=><tr key={c.id}><td>{new Date(c.created_at).toLocaleDateString()}</td><td>{Number(c.collected_service_fee).toLocaleString()} {c.currency}</td><td>{Number(c.commission_amount).toLocaleString()} {c.currency}</td><td>{c.status==="earned"?"Earned — awaiting payment":c.status==="paid"?"Paid":c.status}</td><td>{c.paid_at?new Date(c.paid_at).toLocaleDateString():"—"}</td><td>{c.payout_method||"—"}</td></tr>)}
      {!careCommissions.length&&<tr><td colSpan="6">No CARE commissions earned yet.</td></tr>}
    </tbody></table></div>
    <p className="notice">Student ambassadors introduce interested clients only. Do not collect rent or deposits, promise property availability or prices, or negotiate on CARE's behalf. CARE administration handles client verification, transactions, commission approval and manual payment.</p>
    {note&&<p className="notice" role="status">{note}</p>}
    <button className="secondary" type="button" onClick={load}>Refresh earnings</button>
  </section>;
}

function AdminPanel({ session, profile, language="en" }) {
  const t = (text) => translations[language]?.[text] || text;
  const [tab, setTab] = useState("Overview");
  const [brandLogoFile, setBrandLogoFile] = useState(null);
  const [brandLogoBusy, setBrandLogoBusy] = useState(false);
  const brandLogoUrl = getCagOfficialLogoUrl();
  async function uploadOfficialLogo(){
    if(!brandLogoFile) return;
    if(brandLogoFile.type !== "image/png"){setNotice("Please choose the official logo as a PNG image.");return;}
    if(brandLogoFile.size > 5*1024*1024){setNotice("The logo file must be 5 MB or smaller.");return;}
    setBrandLogoBusy(true);setNotice("Uploading the official CAG logo...");
    const {error}=await supabase.storage.from("cag-brand-assets").upload("official-logo.png",brandLogoFile,{upsert:true,contentType:"image/png",cacheControl:"3600"});
    setBrandLogoBusy(false);
    if(error){setNotice("Logo upload failed: "+error.message);return;}
    setBrandLogoFile(null);
    setNotice("Official CAG logo uploaded successfully. Refresh the page to see it on certificates.");
  }
  const [courses, setCourses] = useState([]);
  const [lessons, setLessons] = useState([]);
  const [exams, setExams] = useState([]);
  const [examCourse, setExamCourse] = useState("");
  const [examTitle, setExamTitle] = useState("Final Examination");
  const [examInstructions, setExamInstructions] = useState("");
  const [examQuestionText, setExamQuestionText] = useState("");
  const [examOptions, setExamOptions] = useState(["","","",""]);
  const [examCorrectOption, setExamCorrectOption] = useState("0");
  const [examPoints, setExamPoints] = useState("1");
  const [selectedExam, setSelectedExam] = useState("");
  const [reviewQuestions, setReviewQuestions] = useState([]);
  const [reviewBusy, setReviewBusy] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [lessonTitle, setLessonTitle] = useState("");
  const [lessonContent, setLessonContent] = useState("");
  const [lessonVideo, setLessonVideo] = useState("");
  const [payments, setPayments] = useState([]);
  const [studentProfiles, setStudentProfiles] = useState([]);
  const [referralRows,setReferralRows]=useState([]); const [commissionRows,setCommissionRows]=useState([]); const [careReferralRows,setCareReferralRows]=useState([]); const [careCommissionRows,setCareCommissionRows]=useState([]);
  const [careAdminNotes,setCareAdminNotes]=useState({});
  const [programmeEnrollments, setProgrammeEnrollments] = useState([]);
  const [registrationRequests, setRegistrationRequests] = useState([]);
  const [programmeSubmissions, setProgrammeSubmissions] = useState([]);
  const [reviewFeedback, setReviewFeedback] = useState({});
  const [academicProgrammes, setAcademicProgrammes] = useState([]);
  const [selectedProgrammeExam, setSelectedProgrammeExam] = useState("");
  const [programmeExamQuestions, setProgrammeExamQuestions] = useState([]);
  const [programmeExamReviewBusy, setProgrammeExamReviewBusy] = useState(false);
  const [programmeExamPreviewOpen, setProgrammeExamPreviewOpen] = useState(false);
  const [programmeExamPreviewAnswers, setProgrammeExamPreviewAnswers] = useState({});
  const [messages, setMessages] = useState([]);
  const [notice, setNotice] = useState("");
  const [openingPaymentProof,setOpeningPaymentProof] = useState(""); const [openingFile,setOpeningFile] = useState("");
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [department, setDepartment] = useState("Leadership & Management");
  const [level, setLevel] = useState("Beginner");
  const [feeType, setFeeType] = useState("Free");
  const [feeAmount, setFeeAmount] = useState("");
  const [duration, setDuration] = useState("");
  const [busy, setBusy] = useState(false);
  async function refresh() {
    if (!supabase) return;
    const [c,p,m,x,ps,ap,pe,pq,sp,rr,pr,rf,cm,careR,careC] = await Promise.all([
      supabase.from("courses").select("*").order("created_at",{ascending:false}),
      supabase.from("payment_submissions").select("*").order("created_at",{ascending:false}),
      supabase.from("contact_messages").select("*").order("created_at",{ascending:false}),
      supabase.from("exams").select("*").order("course_id"),
      supabase.from("programme_assignment_submissions").select("*,profiles!programme_assignment_submissions_student_id_fkey(full_name),programme_assignments(title,programme_id,required,academic_programmes(title,department,level))").order("submitted_at",{ascending:false}),
      supabase.from("academic_programmes").select("id,department,level,title,description,fee_amount,fee_currency,published,pass_mark,programme_courses(course_id,courses(title))").order("department").order("level"),
      supabase.from("programme_exams").select("id,programme_id,title,published,pass_mark").order("created_at"),
      supabase.from("programme_exam_questions").select("exam_id"),
      supabase.from("profiles").select("id,full_name,email,phone,country,role,approved,created_at").eq("role","student").order("created_at",{ascending:false}),
      supabase.from("student_registration_requests").select("id,full_name,email,phone,country,status,created_at").eq("status","pending").order("created_at",{ascending:true}),
      supabase.from("programme_enrollments").select("id,student_id,programme_id,status,payment_status,enrolled_at,academic_programmes(title,department,level)").order("enrolled_at",{ascending:false}),
      supabase.from("student_referrals").select("*").order("created_at",{ascending:false}),
      supabase.from("referral_commissions").select("*").order("created_at",{ascending:false}),
      supabase.from("care_student_referrals").select("*").order("created_at",{ascending:false}),
      supabase.from("care_referral_commissions").select("*").order("created_at",{ascending:false})
    ]);
    const programmeExams=(pe.data||[]).map(ex=>({...ex,programme_exam_questions:(pq.data||[]).filter(q=>q.exam_id===ex.id)}));
    const programmeRows=(ap.data||[]).map(programme=>({...programme,programme_exams:programmeExams.filter(ex=>ex.programme_id===programme.id)}));
    setCourses(c.data||[]); setPayments(p.data||[]); setMessages(m.data||[]); setExams(x.data||[]); setProgrammeSubmissions(ps.data||[]); setAcademicProgrammes(programmeRows); setStudentProfiles(sp.data||[]); setRegistrationRequests(rr.data||[]); setProgrammeEnrollments(pr.data||[]); setReferralRows(rf.data||[]);setCommissionRows(cm.data||[]);setCareReferralRows(careR.data||[]);setCareCommissionRows(careC.data||[]);
    let l = null;
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        l = await supabase.from("lessons")
          .select("id,course_id,title,content,video_url,position,translations")
          .order("position", { ascending: true });
      } catch (error) {
        l = { data: null, error };
      }
      if (!l?.error) break;
      const lessonErrorMessage = String(l.error?.message || l.error);
      if (attempt === 2 || !/failed to fetch|network|timeout/i.test(lessonErrorMessage)) break;
      await new Promise(resolve => setTimeout(resolve, 500 * (attempt + 1)));
    }
    if (!l) l = { data: null, error: new Error("Lesson request did not return a response.") };
    setLessons(l.data || []);
    const errors = [
      c.error && "Courses: " + c.error.message,
      p.error && "Payments: " + p.error.message,
      m.error && "Messages: " + m.error.message,
      x.error && "Examinations: " + x.error.message,
      ps.error && "Programme submissions: " + ps.error.message,
      ap.error && "Programmes: " + ap.error.message,
      pe.error && "Programme examinations: " + pe.error.message,
      pq.error && "Programme examination questions: " + pq.error.message,
      sp.error && "Student accounts: " + sp.error.message,
      rr.error && "Registration requests: " + rr.error.message,
      pr.error && "Programme enrolments: " + pr.error.message,
      rf.error && "Student referrals: " + rf.error.message,
      cm.error && "Referral commissions: " + cm.error.message,
      careR.error && "CARE referrals: " + careR.error.message,
      careC.error && "CARE commissions: " + careC.error.message,
      l.error && "Lessons: " + l.error.message
    ].filter(Boolean);
    setNotice(errors.length ? errors.join(" | ") : "All records loaded successfully.");
  }
  useEffect(()=>{refresh();},[]);
  async function approveRegistrationRequest(requestId) {
    setBusy(true); setNotice("Approving request and sending invitation...");
    const {data,error}=await supabase.functions.invoke("approve-student-registration",{body:{request_id:requestId}});
    setBusy(false);
    setNotice(error ? "Could not approve registration: "+error.message : (data?.error || data?.message || "Registration processed."));
    if(!error && data?.success) await refresh();
  }
  async function setStudentApproval(studentId, approved) {
    setBusy(true); setNotice("");
    const {error}=await supabase.from("profiles").update({approved}).eq("id",studentId).eq("role","student");
    setBusy(false);
    setNotice(error ? "Student approval could not be updated: "+error.message : (approved ? "Student account approved. Learning portal access is now enabled." : "Student access has been suspended."));
    if(!error) await refresh();
  }
  async function loadExamQuestions(examId = selectedExam) {
    if (!examId) { setReviewQuestions([]); return; }
    setReviewBusy(true);
    const { data, error } = await supabase.from("exam_questions")
      .select("id,question,options,correct_option,points,position")
      .eq("exam_id", examId).order("position", {ascending:true});
    setReviewBusy(false);
    if (error) { setNotice("Could not load examination questions: " + error.message); return; }
    setReviewQuestions(data || []);
  }
  useEffect(()=>{loadExamQuestions(selectedExam);},[selectedExam]);
  async function addCourse(e) {
    e.preventDefault(); if(!title.trim()) return;
    setBusy(true); setNotice("");
    const {error}=await supabase.from("courses").insert({
      title:title.trim(), summary:summary.trim(), description:summary.trim(),
      category:"CALS", department, level, fee_type:feeType,
      fee_amount:feeType === "Paid" && feeAmount.trim() ? Number(feeAmount) : null,
      fee_currency:"XAF", duration:duration.trim() || null, published:true
    });
    setBusy(false); setNotice(error?error.message:"Course added and published.");
    if(!error){setTitle("");setSummary("");setFeeAmount("");setDuration("");refresh();}
  }
  async function addLesson(e) {
    e.preventDefault();
    if (!selectedCourse || !lessonTitle.trim()) { setNotice("Choose a course and enter a lesson title."); return; }
    setBusy(true); setNotice("");
    const nextPosition = lessons.filter(x => x.course_id === selectedCourse).length + 1;
    const { error } = await supabase.from("lessons").insert({
      course_id: selectedCourse,
      title: lessonTitle.trim(),
      content: lessonContent.trim(),
      video_url: lessonVideo.trim() || null,
      position: nextPosition
    });
    setBusy(false);
    setNotice(error ? error.message : "Lesson added successfully.");
    if (!error) { setLessonTitle(""); setLessonContent(""); setLessonVideo(""); await refresh(); }
  }
  async function deleteLesson(id) {
    if (!window.confirm("Delete this lesson? This cannot be undone.")) return;
    setBusy(true);
    const { error } = await supabase.from("lessons").delete().eq("id", id);
    setBusy(false);
    setNotice(error ? error.message : "Lesson deleted.");
    if (!error) await refresh();
  }
  async function expandFoundationCurriculum() {
    const course = courses.find(c => c.id === selectedCourse);
    if (!course || !course.title.toLowerCase().includes("foundations of transformational leadership")) {
      setNotice("Select the Foundations of Transformational Leadership course first.");
      return;
    }
    const modules = [
      {
        title: "What is Leadership",
        content: `WHAT IS LEADERSHIP?

Leadership is the process of influencing, guiding and supporting people to work willingly toward a shared purpose. It is not simply a job title, the power to give instructions, or the ability to control others. A person demonstrates leadership when their words, decisions and actions help a group understand its direction and make meaningful progress.

THE CORE ELEMENTS OF LEADERSHIP
1. Vision: a clear picture of a worthwhile future that gives people direction.
2. Influence: the ability to earn trust and encourage commitment through example, communication and sound judgement.
3. Shared purpose: a goal that people understand and can contribute to.
4. Responsibility: accepting accountability for decisions, conduct and results.
5. Service: helping people develop and removing barriers that prevent them from contributing.

LEADERSHIP IN PRACTICE
A student who organises classmates to solve a community problem is demonstrating leadership even without an official position. A team member who listens to different views, helps resolve disagreement and keeps the group focused is also leading. Leadership can therefore be practised at school, at work, in a family, in a business and in a community.

IMPORTANT DISTINCTIONS
Popularity is not the same as leadership. A popular person may attract attention without taking responsibility. Authority comes from an assigned position, while influence can also be earned through credibility and service. Good leadership combines direction with respect for the people being led.

REFLECTION
Think of a group you belong to. What shared goal does the group have? What actions could help the group make progress? Identify one way you can lead through service rather than waiting for a title.

KEY TAKEAWAY
Leadership is purposeful influence exercised responsibly to help people move toward a shared goal.`
      },
      {
        title: "Leadership Versus Management",
        content: `LEADERSHIP VERSUS MANAGEMENT

Leadership and management are closely related, but they make different contributions to organisational success. Leadership focuses strongly on direction, purpose, influence and change. Management focuses strongly on planning, organising, coordinating resources and maintaining reliable operations.

THE CONTRIBUTION OF LEADERSHIP
A leader explains why a goal matters, builds commitment, encourages new ideas and helps people navigate change. Leadership asks questions such as: Where should we go? Why does this matter? How can we bring people along?

THE CONTRIBUTION OF MANAGEMENT
A manager translates goals into workable plans, assigns responsibilities, monitors budgets and schedules, coordinates people and checks whether agreed standards are met. Management asks: What needs to be done? Who is responsible? What resources and timelines are required?

A PRACTICAL EXAMPLE
A school wants to improve reading outcomes. Leadership involves communicating the importance of literacy, inspiring teachers and families, and creating belief that improvement is possible. Management involves preparing the reading timetable, allocating books, assigning staff, tracking attendance and reviewing assessment results. The school needs both.

COMMON MISUNDERSTANDINGS
Leadership is not automatically better than management. Inspiration without planning can produce promises without results. Efficient administration without purpose can keep an organisation busy without moving it toward meaningful progress. One person may perform both roles, depending on the situation.

HOW TO COMBINE THEM
Start with a clear purpose, involve the people affected, convert the purpose into specific actions, provide resources, monitor progress and learn from results. Communicate the reason for the work while also clarifying responsibilities and deadlines.

REFLECTION
Choose a project you know. Identify one leadership activity and one management activity that would help it succeed.

KEY TAKEAWAY
Leadership creates direction and commitment; management organises people and resources to turn plans into consistent results.`
      },
      {
        title: "Leadership Styles",
        content: `LEADERSHIP STYLES

A leadership style is the typical way a leader makes decisions, communicates, motivates people and responds to challenges. No single style is best in every situation. Effective leaders understand their people, the task, the level of urgency and the risks before choosing how to lead.

COMMON LEADERSHIP STYLES
1. Autocratic: the leader makes decisions with limited consultation. It can be useful during emergencies or when a decision must be made quickly, but excessive use can reduce participation and ownership.
2. Democratic or participative: the leader invites ideas and involves people in decisions. It can improve commitment and the quality of decisions, although consultation may take more time.
3. Laissez-faire or delegative: the leader gives capable people substantial freedom to decide how to complete their work. It can support creativity and ownership when expectations and accountability are clear, but may create confusion when guidance is missing.
4. Transformational: the leader communicates an inspiring purpose, models desired values, encourages new thinking and supports individual growth.
5. Transactional: the leader clarifies tasks, standards, rewards and consequences. It can help maintain routine performance and clear expectations.

CHOOSING A STYLE
Consider the urgency of the situation, the experience of the team, the complexity of the task and the need for participation. A crisis may require decisive direction. A complex improvement project may benefit from consultation. Skilled professionals may perform well with delegated responsibility and clear outcomes.

ADAPTABILITY AND ETHICS
Adapting a style does not mean abandoning fairness or respect. Leaders should explain decisions, listen where possible, avoid humiliating people and remain accountable. A style should serve the goal and the people, not the leader's ego.

REFLECTION
Imagine your team must solve a problem by tomorrow, and then imagine the same team is planning a long-term project. Would you use the same approach in both situations? Explain why.

KEY TAKEAWAY
Effective leaders choose and adapt their approach to fit the people, purpose and circumstances.`
      },
      {
        title: "Transformational Leadership",
        content: `TRANSFORMATIONAL LEADERSHIP

Transformational leadership is an approach in which a leader helps people grow beyond narrow self-interest by building commitment to a meaningful shared vision. The leader encourages positive change, develops people and models the values they want the group to practise.

THE FOUR COMMON DIMENSIONS
1. Idealised influence: the leader earns trust by acting with integrity, consistency and responsibility. People see the leader as a credible example.
2. Inspirational motivation: the leader communicates an engaging vision, explains why the work matters and helps people believe progress is possible.
3. Intellectual stimulation: the leader invites questions, challenges assumptions respectfully and encourages creative problem-solving.
4. Individualised consideration: the leader pays attention to individual strengths and development needs, offering coaching, encouragement and appropriate support.

WHAT IT LOOKS LIKE
A transformational leader does not merely announce that a school should improve. They explain the purpose, invite teachers and students to contribute ideas, model commitment, support people who need help and recognise progress. The vision becomes practical through everyday behaviour.

BENEFITS AND RESPONSIBILITIES
This approach can strengthen motivation, learning, innovation and commitment. However, an inspiring vision must remain realistic and ethical. Leaders should not manipulate people, demand blind loyalty or promise outcomes they cannot guarantee. They must welcome evidence and remain accountable.

REFLECTION
Identify one change you would like to see in your school, workplace or community. Describe how you could communicate the vision and help others contribute to it.

KEY TAKEAWAY
Transformational leadership combines credible example, shared inspiration, new thinking and individual development to support meaningful change.`
      },
      {
        title: "Vision, Mission and Shared Purpose",
        content: `VISION, MISSION AND SHARED PURPOSE

A vision describes the future an organisation or group hopes to create. A mission explains its central purpose and the work it exists to do. Shared purpose connects people to the reason their effort matters.

WRITING A USEFUL VISION
A useful vision is clear, meaningful and future-focused. It should be ambitious enough to inspire but realistic enough to guide choices. Avoid vague statements that sound impressive but do not help people decide what to do.

CONNECTING VISION TO ACTION
A leader translates a broad vision into priorities, measurable objectives and practical steps. For example, a vision of a community where young people are prepared for work can lead to objectives such as delivering skills workshops, mentoring participants and tracking course completion.

BUILDING SHARED OWNERSHIP
People are more likely to support a vision when they understand it and have a chance to contribute. Explain the purpose in plain language, listen to concerns, invite useful ideas and show how individual roles connect to the larger goal.

KEEPING THE VISION CREDIBLE
Leaders should communicate honestly about resources, difficulties and progress. Review the plan when circumstances change without losing sight of the underlying purpose.

REFLECTION
Write one sentence describing a positive future for a group you care about. Then write one practical action that would move the group toward it.

KEY TAKEAWAY
A vision describes the desired future, a mission explains the purpose, and shared goals turn both into coordinated action.`
      },
      {
        title: "Communication and Active Listening",
        content: `COMMUNICATION AND ACTIVE LISTENING

Leadership depends on communication because people need to understand the purpose, expectations, decisions and progress of their work. Good communication is not simply speaking confidently; it also requires listening carefully and checking that a message has been understood.

CLEAR LEADERSHIP COMMUNICATION
Use language suited to the audience. State the main point, explain why it matters, give relevant details and clarify the action required. Be honest about what is known, what is uncertain and what happens next. Choose an appropriate channel and allow questions.

ACTIVE LISTENING
Active listening means giving attention to the speaker, avoiding unnecessary interruption, asking clarifying questions and summarising the message to confirm understanding. It shows respect and can reveal information that a leader might otherwise miss.

NON-VERBAL COMMUNICATION
Facial expression, posture, eye contact, tone and pace can reinforce or contradict spoken words. Aim for behaviour that is respectful and consistent with the message. Be aware that non-verbal signals can vary across cultures and individuals.

FEEDBACK
Useful feedback is specific, timely and focused on behaviour or results rather than personal attacks. Effective leaders also invite feedback about their own decisions and conduct.

REFLECTION
In your next conversation, practise summarising the other person's main point before giving your response. Notice whether this improves understanding.

KEY TAKEAWAY
Trust grows when leaders communicate clearly, listen actively and respond respectfully.`
      },
      {
        title: "Emotional Intelligence and Empathy",
        content: `EMOTIONAL INTELLIGENCE AND EMPATHY

Emotional intelligence is the ability to recognise, understand and manage one's emotions and to respond thoughtfully to the emotions of others. It helps leaders make decisions without allowing temporary feelings to control their behaviour.

FIVE PRACTICAL CAPABILITIES
1. Self-awareness: recognising emotions, strengths, limitations and personal triggers.
2. Self-management: pausing before reacting, managing stress and behaving consistently with one's values.
3. Motivation: maintaining effort toward meaningful goals, including when progress is difficult.
4. Empathy: trying to understand another person's perspective and circumstances.
5. Relationship skills: communicating, cooperating, resolving disagreements and building trust.

EMPATHY WITH ACCOUNTABILITY
Empathy does not mean agreeing with every action or avoiding difficult conversations. A leader can understand why someone is struggling while still setting clear expectations and addressing harmful behaviour fairly.

MANAGING CONFLICT
Listen to each person's account, separate facts from assumptions, identify the issue rather than attacking individuals, and agree on a fair next step. Where necessary, involve an appropriate neutral person.

REFLECTION
Think of a situation that made you frustrated. What signs did you notice in yourself, and what response would better reflect your values?

KEY TAKEAWAY
Emotionally intelligent leaders understand their own reactions, consider other perspectives and respond with both compassion and responsibility.`
      },
      {
        title: "Motivation, Teamwork and Delegation",
        content: `MOTIVATION, TEAMWORK AND DELEGATION

A team succeeds when people understand the goal, know their responsibilities and can contribute their strengths. A leader creates conditions in which people are motivated, supported and accountable.

UNDERSTANDING MOTIVATION
People may be motivated by purpose, learning, recognition, belonging, responsibility, fair rewards or opportunities to make a difference. Leaders should not assume that everyone is motivated by the same thing. Ask people what helps them do meaningful work.

BUILDING TEAMWORK
Set a shared goal, agree on roles, establish respectful ways of working and make progress visible. Encourage cooperation rather than unhealthy competition. Recognise contributions fairly and address problems early.

DELEGATION
Delegation means assigning responsibility and appropriate authority for a task while agreeing on the expected result. Effective delegation includes selecting the right person, explaining the outcome, providing necessary resources, agreeing on boundaries and checking progress without unnecessary interference.

ACCOUNTABILITY
Delegation does not mean abandoning responsibility. The leader remains responsible for ensuring that the work is appropriately supported and reviewed. Team members should be able to raise risks and ask for help.

REFLECTION
Choose a task that could be shared. Decide what outcome is required, who is suited to the task and what support or check-in would be reasonable.

KEY TAKEAWAY
Strong leaders build capable teams by connecting people to purpose, delegating clearly and recognising shared responsibility.`
      },
      {
        title: "Ethical Leadership and Decision-Making",
        content: `ETHICAL LEADERSHIP AND DECISION-MAKING

Ethical leadership means using influence and authority responsibly, fairly and honestly. It requires leaders to consider how decisions affect people, not only whether a decision is convenient or profitable.

CORE ETHICAL PRINCIPLES
Integrity means aligning actions with stated values. Fairness means applying standards consistently and considering relevant differences. Respect means treating people with dignity. Transparency means explaining decisions honestly where appropriate. Accountability means accepting responsibility and correcting mistakes.

A PRACTICAL DECISION PROCESS
1. Define the decision and the problem clearly.
2. Gather reliable information and identify who may be affected.
3. Consider duties, rules, values and possible conflicts of interest.
4. Compare options and likely consequences.
5. Seek appropriate advice when the issue is complex.
6. Make and explain a reasoned decision.
7. Review the outcome and learn from it.

POWER AND TRUST
A leadership position should never be used to intimidate, exploit or silence people. Confidential information should be handled responsibly. Leaders should declare relevant conflicts of interest and avoid favouritism.

COURAGE AND CORRECTION
Ethical leaders may need to challenge wrongdoing, admit errors or change a decision when new evidence appears. Protecting one's image should not be more important than doing what is right.

REFLECTION
If a close friend broke a rule that applies to everyone, how could you respond fairly while still treating the person with respect?

KEY TAKEAWAY
Ethical leadership places integrity, fairness, respect and accountability at the centre of decisions.`
      },
      {
        title: "Leading Change and Solving Problems",
        content: `LEADING CHANGE AND SOLVING PROBLEMS

Change is the movement from a current situation toward a different and intended future. Leaders help people understand why change is needed, participate in shaping it and adapt when difficulties arise.

UNDERSTANDING RESISTANCE
People may resist change because they fear losing security, status or familiar routines. They may lack information, skills or trust in the plan. Resistance should be explored rather than dismissed. Listening can reveal practical risks that improve the proposal.

A SIMPLE CHANGE PROCESS
1. Explain the need for change using clear evidence.
2. Describe the desired outcome and what will remain important.
3. Involve affected people in planning where possible.
4. Identify resources, responsibilities and a realistic timeline.
5. Start with manageable actions and provide support or training.
6. Communicate progress and address obstacles.
7. Review results and make improvements.

PROBLEM-SOLVING
Define the problem precisely before choosing a solution. Distinguish root causes from symptoms. Gather evidence, generate options, compare likely benefits and risks, test a practical response and evaluate the result.

LEARNING FROM SETBACKS
Not every initiative succeeds immediately. A responsible leader acknowledges setbacks, communicates honestly and uses evidence to improve the next attempt rather than blaming people unfairly.

REFLECTION
Choose one challenge in a group or community. What evidence would help you understand its root cause before proposing a solution?

KEY TAKEAWAY
Successful change combines a clear reason, participation, practical planning, honest communication and continuous learning.`
      }
    ];
    setBusy(true);
    setNotice("Expanding the course into a complete 10-lesson curriculum...");
    const current = lessons.filter(l => l.course_id === selectedCourse);
    const byTitle = new Map(current.map(l => [l.title.trim().toLowerCase(), l]));
    let updated = 0, added = 0;
    for (let index = 0; index < modules.length; index++) {
      const module = modules[index];
      const existingLesson = byTitle.get(module.title.toLowerCase());
      if (existingLesson) {
        const { error } = await supabase.from("lessons").update({content:module.content, position:index+1}).eq("id", existingLesson.id);
        if (error) { setBusy(false); setNotice("Could not update lesson " + module.title + ": " + error.message); return; }
        updated++;
      } else {
        const { error } = await supabase.from("lessons").insert({course_id:selectedCourse,title:module.title,content:module.content,position:index+1});
        if (error) { setBusy(false); setNotice("Could not add lesson " + module.title + ": " + error.message); return; }
        added++;
      }
    }
    setBusy(false);
    await refresh();
    setNotice("Curriculum expanded successfully: " + updated + " existing lessons updated and " + added + " new lessons added. The course now has 10 detailed lessons. Next we will rebuild the examination with distinct questions.");
  }
  async function createExam(e) {
    e.preventDefault();
    if (!examCourse || !examTitle.trim()) { setNotice("Choose a course and enter an examination title."); return; }
    if (exams.some(x => x.course_id === examCourse)) { setNotice("An examination already exists for this course. Select it below to add questions."); return; }
    setBusy(true);
    const { error } = await supabase.from("exams").insert({course_id:examCourse,title:examTitle.trim(),instructions:examInstructions.trim(),published:false});
    setBusy(false); setNotice(error ? error.message : "Examination created as a draft. Add questions, then publish it.");
    if (!error) { setExamTitle("Final Examination"); setExamInstructions(""); await refresh(); }
  }
  async function addExamQuestion(e) {
    e.preventDefault();
    const exam = exams.find(x=>x.id===selectedExam);
    if (!exam || !examQuestionText.trim() || examOptions.some(x=>!x.trim())) { setNotice("Choose an examination and complete the question and all four options."); return; }
    setBusy(true);
    const { error } = await supabase.from("exam_questions").insert({
      exam_id:selectedExam, question:examQuestionText.trim(), options:examOptions.map(x=>x.trim()),
      correct_option:Number(examCorrectOption), points:Number(examPoints)||1, position:1
    });
    setBusy(false); setNotice(error ? error.message : "Question added successfully.");
    if (!error) { setExamQuestionText(""); setExamOptions(["","","",""]); setExamCorrectOption("0"); setExamPoints("1"); await loadExamQuestions(selectedExam); }
  }
  async function generateExamQuestions() {
    const exam = exams.find(x => x.id === selectedExam);
    if (!exam) { setNotice("Choose an examination first."); return; }
    setBusy(true); setNotice("Preparing questions from the course lessons...");
    const [lessonResult, existingResult] = await Promise.all([
      supabase.from("lessons").select("id,title,content,position").eq("course_id", exam.course_id).order("position", {ascending:true}),
      supabase.from("exam_questions").select("id,question").eq("exam_id", exam.id)
    ]);
    if (lessonResult.error || existingResult.error) {
      setBusy(false);
      setNotice("Questions could not be generated: " + (lessonResult.error?.message || existingResult.error?.message));
      return;
    }
    const sourceLessons = lessonResult.data || [];
    const existing = existingResult.data || [];
    if (!sourceLessons.length) {
      setBusy(false); setNotice("Add course lessons with learning notes before generating examination questions."); return;
    }
    const target = 20;
    const remaining = Math.max(0, target - existing.length);
    if (!remaining) {
      setBusy(false); setNotice("This examination already has 20 or more questions."); return;
    }
    const clean = value => String(value || "").replace(/\\s+/g, " ").trim();
    const summaries = sourceLessons.map(lesson => {
      const raw = clean(lesson.content);
      const firstSentence = raw.split(/(?<=[.!?])\\s+/)[0] || raw;
      return { title: clean(lesson.title), answer: (firstSentence || clean(lesson.title)).slice(0, 190) };
    });
    const newQuestions = [];
    for (let i = 0; i < remaining; i++) {
      const sourceIndex = i % summaries.length;
      const source = summaries[sourceIndex];
      const distractors = summaries.filter((_, index) => index !== sourceIndex)
        .map(item => item.answer)
        .filter((value, index, all) => value && value !== source.answer && all.indexOf(value) === index)
        .slice(0, 3);
      const fallback = [
        "It focuses only on completing tasks without understanding the subject.",
        "It means avoiding the ideas and practices explained in the lesson.",
        "It is unrelated to the learning objectives of this course."
      ];
      while (distractors.length < 3) distractors.push(fallback[distractors.length]);
      const correctPosition = (i * 3) % 4;
      const options = distractors.slice(0, 3);
      options.splice(correctPosition, 0, source.answer);
      newQuestions.push({
        exam_id: exam.id,
        question: "Which statement best reflects the lesson on " + source.title + "?",
        options,
        correct_option: correctPosition,
        points: 1,
        position: existing.length + i + 1
      });
    }
    const { error } = await supabase.from("exam_questions").insert(newQuestions);
    setBusy(false);
    setNotice(error ? "Automatic question generation failed: " + error.message :
      newQuestions.length + " questions generated from the course lessons. Review them below before publishing.");
    if (!error) await loadExamQuestions(exam.id);
  }
  async function replaceWithDistinctQuestions() {
    const exam = exams.find(x => x.id === selectedExam);
    if (!exam) { setNotice("Choose an examination first."); return; }
    if (!window.confirm("Replace all existing questions in this draft examination with a new set of 20 distinct questions?")) return;
    const bank = [
      ["What is the central purpose of leadership? ",["To influence people toward a shared worthwhile goal","To control every decision","To avoid responsibility","To seek personal recognition"],0],
      ["Which action best demonstrates responsible leadership?",["Taking credit for every success","Listening to concerns and accepting accountability","Avoiding difficult conversations","Making promises without plans"],1],
      ["What is a key difference between leadership and management?",["Leadership concerns only rules","Management never involves planning","Leadership creates direction while management organises work and resources","They are exactly the same"],2],
      ["Why does an effective organisation need both leadership and management?",["Inspiration alone guarantees results","Rules make vision unnecessary","Only managers contribute","Direction and organised execution support one another"],3],
      ["Which behaviour is most associated with transformational leadership?",["Inspiring people to grow and contribute to a shared vision","Demanding obedience without explanation","Avoiding innovation","Rewarding only personal loyalty"],0],
      ["A transformational leader responds to a new idea by:",["Rejecting it automatically","Considering its merits and encouraging thoughtful problem-solving","Punishing the person who suggested it","Ignoring the team's feedback"],1],
      ["What does a vision describe?",["A list of daily attendance records","A person's job title","A desired future the group is working toward","A detailed record of past mistakes"],2],
      ["Why should a leader connect daily tasks to the mission?",["To make work more complicated","To remove individual responsibility","To avoid measuring progress","To help people understand the purpose of their contribution"],3],
      ["Which is an example of active listening?",["Giving full attention, asking clarifying questions and summarising what was heard","Interrupting to offer an answer","Preparing a reply without listening","Changing the subject"],0],
      ["How can a leader communicate a difficult decision well?",["Hide the reasons","Explain the reasons honestly and invite respectful questions","Blame the team","Share confusing information"],1],
      ["Emotional intelligence helps a leader to:",["Ignore emotions","Avoid feedback","Recognise and manage emotions while responding thoughtfully to others","Win every disagreement"],2],
      ["A team member is upset after receiving feedback. What is the best first response?",["Dismiss the concern","Publicly embarrass the person","Withdraw all responsibilities","Listen calmly and seek to understand the concern"],3],
      ["What is effective delegation?",["Assigning responsibility with clear expectations and appropriate support","Giving away tasks without guidance","Keeping all important work for oneself","Blaming others for unclear instructions"],0],
      ["Which practice is most likely to strengthen teamwork?",["Encouraging competition at all costs","Agreeing on shared goals, roles and respectful communication","Keeping information from colleagues","Ignoring contributions"],1],
      ["Ethical leadership requires a leader to:",["Change principles for personal benefit","Treat people unfairly when under pressure","Act honestly, fairly and consistently with stated values","Hide conflicts of interest"],2],
      ["When facing an ethical dilemma, a leader should first:",["Choose whatever is easiest","Follow personal advantage only","Ignore who may be affected","Consider facts, values, fairness and consequences"],3],
      ["What is a useful first step in solving a team problem?",["Define the problem and examine its causes","Blame the first person available","Choose a solution before gathering facts","Ignore evidence"],0],
      ["Why should leaders involve people affected by a change?",["It removes the need for planning","Their perspectives can reveal needs, risks and practical solutions","It guarantees everyone will agree","It transfers all responsibility away from the leader"],1],
      ["What is the value of evaluating a change after implementation?",["To find someone to punish","To avoid future improvements","To learn what worked and what needs adjustment","To prove the original plan can never change"],2],
      ["A change initiative is not achieving its goals. What should a responsible leader do?",["Pretend everything is successful","Stop communicating","Blame the community","Review evidence, listen to feedback and adapt the plan"],3]
    ];
    setBusy(true);
    setNotice("Preparing the new 20-question examination...");
    const { data: inserted, error: insertError } = await supabase.from("exam_questions").insert(bank.map((q,i)=>({
      exam_id:exam.id, question:q[0], options:q[1], correct_option:q[2], points:1, position:i+1
    }))).select("id");
    if (insertError) {
      setBusy(false); setNotice("Could not create the new question set: " + insertError.message); return;
    }
    const newIds = (inserted || []).map(q=>q.id);
    let query = supabase.from("exam_questions").delete().eq("exam_id",exam.id);
    if (newIds.length) query = query.not("id","in","("+newIds.join(",")+")");
    const { error: deleteError } = await query;
    setBusy(false);
    if (deleteError) {
      setNotice("The new questions were added, but old questions could not all be removed: " + deleteError.message);
    } else {
      setNotice("Success: 20 distinct course-specific questions have replaced the repetitive set. Review all questions before publishing.");
    }
    await loadExamQuestions(exam.id);
  }
  async function publishExam(id) {
    setBusy(true);
    const count = await supabase.from("exam_questions").select("id",{count:"exact",head:true}).eq("exam_id",id);
    if (count.error || !count.count) { setBusy(false); setNotice(count.error?.message || "Add at least one question before publishing."); return; }
    const {error}=await supabase.from("exams").update({published:true}).eq("id",id);
    setBusy(false); setNotice(error ? error.message : "Examination published. Enrolled students can now take it after completing all lessons.");
    if(!error) await refresh();
  }
  async function unpublishExam(id) {
    setBusy(true); const {error}=await supabase.from("exams").update({published:false}).eq("id",id);
    setBusy(false); setNotice(error?error.message:"Examination unpublished."); if(!error) await refresh();
  }
  async function setProgrammePublished(id,published) {
    setBusy(true);setNotice("");
    const {error}=published
      ? await supabase.rpc("publish_academic_programme",{p_programme_id:id})
      : await supabase.from("academic_programmes").update({published:false}).eq("id",id);
    setBusy(false);setNotice(error?"Programme update failed: "+error.message:(published?"Programme published after readiness checks.":"Programme unpublished."));
    if(!error)await refresh();
  }
  async function loadProgrammeExamQuestions(examId) {
    setSelectedProgrammeExam(examId);
    if (!examId) { setProgrammeExamQuestions([]); return; }
    setProgrammeExamReviewBusy(true);
    const {data,error}=await supabase.from("programme_exam_questions")
      .select("id,question,options,correct_option,points,position")
      .eq("exam_id",examId).order("position",{ascending:true});
    setProgrammeExamReviewBusy(false);
    if(error){setNotice("Could not load programme examination questions: "+error.message);return;}
    setProgrammeExamQuestions(data||[]);
  }
  function editProgrammeQuestion(id,field,value) {
    setProgrammeExamQuestions(rows=>rows.map(q=>q.id===id?{...q,[field]:value}:q));
  }
  async function saveProgrammeQuestion(q) {
    if(!q.question.trim()||!Array.isArray(q.options)||q.options.length!==4||q.options.some(x=>!String(x).trim())){
      setNotice("Each question needs question text and four completed answer options.");return;
    }
    if(!Number.isInteger(Number(q.correct_option))||Number(q.correct_option)<0||Number(q.correct_option)>3){
      setNotice("Select the correct answer for this question.");return;
    }
    setBusy(true);setNotice("");
    const {error}=await supabase.from("programme_exam_questions").update({
      question:q.question.trim(),options:q.options,correct_option:Number(q.correct_option),
      points:Math.max(1,Number(q.points)||1)
    }).eq("id",q.id);
    setBusy(false);
    setNotice(error?"Question save failed: "+error.message:"Question "+q.position+" saved.");
  }
  async function setProgrammeExamPublished(id,published) {
    setBusy(true);setNotice("");
    const {error}=published
      ? await supabase.rpc("publish_programme_exam",{p_exam_id:id})
      : await supabase.from("programme_exams").update({published:false}).eq("id",id);
    setBusy(false);setNotice(error?"Examination update failed: "+error.message:(published?"General examination published after question-count validation.":"General examination unpublished."));
    if(!error)await refresh();
  }
  async function reviewProgrammeSubmission(id,status,feedback) {
    setBusy(true);setNotice("");
    const {error}=await supabase.rpc("review_programme_assignment_submission",{
      p_submission_id:id,p_status:status,p_feedback:feedback||null
    });
    setBusy(false);setNotice(error?"Assignment review failed: "+error.message:"Assignment marked "+status+".");
    if(!error)await refresh();
  }
  async function openAssignmentFile(path){
    if(!path)return; setOpeningFile(path);
    const {data,error}=await supabase.storage.from("assignment-submissions").createSignedUrl(path,300);
    setOpeningFile("");
    if(error){setNotice("Could not open assignment attachment: "+error.message);return;}
    window.open(data.signedUrl,"_blank","noopener,noreferrer");
  }
  async function openPaymentProof(path){
    if(!path)return; setOpeningPaymentProof(path);
    const {data,error}=await supabase.storage.from("Payment-proofs").createSignedUrl(path,300);
    setOpeningPaymentProof("");
    if(error){setNotice("Could not open payment proof: "+error.message);return;}
    window.open(data.signedUrl,"_blank","noopener,noreferrer");
  }
  async function markReferralCommissionPaid(commissionId) {
    const method=window.prompt("Payment method: enter Muni Dinero, MTN Mobile Money, or Other","Muni Dinero");
    if(!method)return;
    const reference=window.prompt("Enter the payment transaction reference:");
    if(!reference)return;
    if(!window.confirm("Confirm that this commission has actually been paid?"))return;
    setBusy(true);setNotice("");
    const {error}=await supabase.rpc("mark_cals_referral_commission_paid",{p_commission_id:commissionId,p_method:method.trim(),p_reference:reference.trim()});
    setBusy(false);setNotice(error?"Commission payment update failed: "+error.message:"Commission marked as paid and recorded.");
    if(!error)await refresh();
  }
  async function reviewCareReferral(row,status) {
    const note=(careAdminNotes[row.id] ?? row.admin_note ?? "").trim();
    setBusy(true);setNotice("");
    const {error}=await supabase.rpc("review_care_student_referral",{p_referral_id:row.id,p_status:status,p_admin_note:note||null});
    setBusy(false);setNotice(error?"CARE referral update failed: "+error.message:"CARE referral status and administrator note saved.");
    if(!error)await refresh();
  }
  async function recordCareCommission(row,file,inputElement) {
    if(!file)return;
    const allowed=["application/pdf","image/jpeg","image/png"];
    if(!allowed.includes(file.type)||file.size>10*1024*1024){
      setNotice("Upload a PDF, JPG or PNG evidence file no larger than 10 MB.");
      if(inputElement)inputElement.value="";
      return;
    }
    const fee=window.prompt("Enter the actual CARE service fee received (not property value or total rent):");
    if(fee===null){if(inputElement)inputElement.value="";return;}
    const amount=Number(fee);
    if(!Number.isFinite(amount)||amount<=0){setNotice("Enter a valid service fee greater than zero.");if(inputElement)inputElement.value="";return;}
    const currencyInput=window.prompt("Currency (for example XAF):","XAF");
    if(currencyInput===null){if(inputElement)inputElement.value="";return;}
    const currency=currencyInput.trim().toUpperCase()||"XAF";
    const noteInput=window.prompt("Enter the receipt number or transaction reference shown on the evidence (minimum 8 characters):","");
    if(noteInput===null){if(inputElement)inputElement.value="";return;}
    const note=noteInput.trim();
    if(note.length<8){setNotice("A valid receipt or transaction reference of at least 8 characters is required.");if(inputElement)inputElement.value="";return;}
    if(!window.confirm("Confirm CARE received this service fee and the uploaded receipt proves it. Record a 10% commission of "+(amount*0.1).toLocaleString()+" "+currency+"?")){if(inputElement)inputElement.value="";return;}
    setBusy(true);setNotice("Uploading private CARE fee evidence...");
    const safeName=file.name.replace(/[^a-zA-Z0-9._-]/g,"_").slice(-100)||"receipt";
    const path=session.user.id+"/"+row.id+"/"+Date.now()+"-"+safeName;
    const {error:uploadError}=await supabase.storage.from("care-service-fee-evidence").upload(path,file,{upsert:false,contentType:file.type});
    if(uploadError){setBusy(false);setNotice("Evidence upload failed: "+uploadError.message);if(inputElement)inputElement.value="";return;}
    const {error}=await supabase.rpc("record_care_referral_commission",{
      p_referral_id:row.id,p_collected_service_fee:amount,p_evidence_path:path,p_currency:currency,p_admin_note:note
    });
    if(error){
      const {error:cleanupError}=await supabase.storage.from("care-service-fee-evidence").remove([path]);
      setBusy(false);
      setNotice("CARE commission could not be recorded: "+error.message+(cleanupError?" Evidence file cleanup also needs admin attention.":""));
    }else{
      setBusy(false);setNotice("CARE commission recorded at 10% with private receipt evidence attached.");
      await refresh();
    }
    if(inputElement)inputElement.value="";
  }
  async function openCareEvidence(path){
    if(!path)return;
    setBusy(true);setNotice("");
    const {data,error}=await supabase.storage.from("care-service-fee-evidence").createSignedUrl(path,300);
    setBusy(false);
    if(error){setNotice("Could not open CARE fee evidence: "+error.message);return;}
    window.open(data.signedUrl,"_blank","noopener,noreferrer");
  }
  async function markCareCommissionPaid(id) {
    const method=window.prompt("Payment method: enter Muni Dinero, MTN Mobile Money, or Other","Muni Dinero");
    if(!method)return;
    const reference=window.prompt("Enter the payment transaction reference:");
    if(!reference)return;
    if(!window.confirm("Confirm that this CARE commission has actually been paid?"))return;
    setBusy(true);setNotice("");
    const {error}=await supabase.rpc("mark_care_referral_commission_paid",{p_commission_id:id,p_method:method.trim(),p_reference:reference.trim()});
    setBusy(false);setNotice(error?"CARE commission payment update failed: "+error.message:"CARE commission marked as paid and recorded.");
    if(!error)await refresh();
  }
  async function reviewPayment(payment,status) {
    setBusy(true);setNotice("");
    let error=null;
    if(payment.programme_id){
      const result=await supabase.rpc("review_cag_programme_payment",{p_payment_id:payment.id,p_status:status});
      error=result.error;
    }else{
      const result=await supabase.from("payment_submissions").update({status,reviewed_by:session.user.id,reviewed_at:new Date().toISOString()}).eq("id",payment.id);
      error=result.error;
    }
    setBusy(false);setNotice(error?error.message:"Payment "+status+".");
    if(!error)refresh();
  }
  if(!session||profile?.role!=="admin") return <section className="wrap inner-page"><h1>{t("Administrator access required")}</h1><p>This area is restricted to authorised CAG administrators.</p></section>;
  return <section className="wrap inner-page">
    <label>{t("CAG MANAGEMENT")}</label><h1>{t("Administration Dashboard")}</h1>
    <p>{t("Welcome,")} {profile.full_name||session.user.email}. {t("Manage core website records here.")}</p>
    <div className="admin-tabs">{["Overview","Brand & Logo","Registration Requests","Students","Referrals & Commissions","CAG Earnings Management","Courses","Examinations","Programmes","Assignments","Payments","Messages"].map(x=><button className={tab===x?"active":""} key={x} onClick={()=>setTab(x)}>{t(x)}{x==="Registration Requests" ? " ("+registrationRequests.length+" pending)" : x==="Students" ? " ("+studentProfiles.filter(p=>!p.approved).length+" pending)" : ""}</button>)}</div>
    {notice&&<p className="notice">{notice}</p>}
    {(tab==="Brand & Logo"||tab==="Overview")&&<section className="brand-logo-manager"><h2>Official CAG brand logo</h2><p className="muted">Upload the official logo directly from your phone. Select a PNG image (maximum 5 MB). The logo will be used on programme certificates.</p>{brandLogoUrl&&<div className="brand-logo-preview"><img src={brandLogoUrl+"?v="+Date.now()} alt="Current official CAG logo"/><span>Current uploaded logo</span></div>}<label className="file-upload-label">Choose official CAG logo (PNG)<input type="file" accept="image/png,.png" onChange={e=>setBrandLogoFile(e.target.files?.[0]||null)}/></label>{brandLogoFile&&<p>Selected: <b>{brandLogoFile.name}</b> · {(brandLogoFile.size/1024).toFixed(0)} KB</p>}<button className="cta" type="button" disabled={!brandLogoFile||brandLogoBusy} onClick={uploadOfficialLogo}>{brandLogoBusy?"Uploading...":"Upload and publish official logo"}</button></section>}
    {tab==="Registration Requests"&&<><h2>{t("New student registration requests")}</h2><p className="muted">Review each request before an account is created. Approval sends an email invitation for the student to set their password. After accepting the invitation, the student can sign in and access the learning portal without repeated administrator approval.</p>
      {registrationRequests.length ? registrationRequests.map(request=><article className="admin-row" key={request.id}><div><b>{request.full_name}</b><p>{request.email}</p><p><b>Phone:</b> {request.phone||"Not provided"} · <b>Country:</b> {request.country||"Not provided"}</p><small>Requested: {new Date(request.created_at).toLocaleString()} · Awaiting review</small></div><div className="admin-actions"><button disabled={busy} onClick={()=>approveRegistrationRequest(request.id)}>{t("Approve & email invitation")}</button></div></article>) : <p>{t("No pending registration requests.")}</p>}
      <button className="secondary" onClick={refresh}>{t("Refresh requests")}</button></>}
    {tab==="Students"&&<><h2>{t("Student account approvals")}</h2><p className="muted">Administrator approval is required only once, during a student's initial registration. After approval, the student can sign in and access the learning portal whenever needed, unless an administrator suspends access. Account approval grants access to enrol and study; it does not automatically approve paid programme fees.</p>
      {studentProfiles.length ? <>
      <div className="cards">
        <article className="card"><h3>Total students</h3><strong>{studentProfiles.length}</strong><p>Registered accounts</p></article>
        <article className="card"><h3>Approved students</h3><strong>{studentProfiles.filter(s=>s.approved).length}</strong><p>Active access</p></article>
        <article className="card"><h3>Programme enrolments</h3><strong>{programmeEnrollments.length}</strong><p>Total enrolment records</p></article>
        <article className="card"><h3>Countries</h3><strong>{new Set(studentProfiles.map(s=>s.country).filter(Boolean)).size}</strong><p>Countries represented</p></article>
      </div>
      <h3>Enrolments by programme</h3>
      {(()=>{const counts={};programmeEnrollments.forEach(e=>{const k=e.academic_programmes?.title||"Programme";counts[k]=(counts[k]||0)+1;});const rows=Object.entries(counts).sort((a,b)=>b[1]-a[1]);const max=Math.max(1,...rows.map(r=>r[1]));return rows.length?<div className="student-enrolment-chart">{rows.map(([label,count])=><div className="student-chart-row" key={label}><span>{label}</span><div className="student-chart-track"><i style={{width:(count/max*100)+"%"}}/></div><b>{count}</b></div>)}</div>:<p className="muted">Chart will appear when programme enrolments are recorded.</p>;})()}
      <h3>Student directory</h3>
      <div className="student-table-wrap"><table className="student-directory-table">
        <thead><tr><th>No.</th><th>Student name</th><th>Email address</th><th>Phone number</th><th>Country</th><th>Registration date</th><th>Enrolled programmes</th><th>Account status</th><th>Action</th></tr></thead>
        <tbody>{studentProfiles.map((student,index)=><tr key={student.id}>
          <td>{index+1}</td><td>{student.full_name||"Student"}</td><td>{student.email||"—"}</td><td>{student.phone||"Not provided"}</td><td>{student.country||"Not provided"}</td>
          <td>{student.created_at?new Date(student.created_at).toLocaleDateString():"—"}</td>
          <td>{programmeEnrollments.filter(e=>e.student_id===student.id).map(e=>e.academic_programmes?.title||"Programme").join(", ")||"None yet"}</td>
          <td><span className={student.approved?"student-status-approved":"student-status-pending"}>{student.approved?"Approved":"Awaiting approval"}</span></td>
          <td>{student.approved?<button className="secondary" disabled={busy} onClick={()=>setStudentApproval(student.id,false)}>Suspend</button>:<button disabled={busy} onClick={()=>setStudentApproval(student.id,true)}>Approve</button>}</td>
        </tr>)}</tbody>
      </table></div>
    </> : <p>No student accounts found yet.</p>}
      <button className="secondary" onClick={refresh}>{t("Refresh student list")}</button></>}
    {tab==="Referrals & Commissions"&&<><h2>Student referral & manual commission payments</h2>
      <div className="cards">
        <article className="card"><h3>Successful referrals</h3><strong>{referralRows.length}</strong></article>
        <article className="card"><h3>Commissions earned</h3><strong>{formatCommissionTotals(commissionRows, c => c.status !== "reversed")}</strong></article>
        <article className="card"><h3>Awaiting manual payment</h3><strong>{formatCommissionTotals(commissionRows, c => c.status === "earned")}</strong></article>
        <article className="card"><h3>Already paid</h3><strong>{formatCommissionTotals(commissionRows, c => c.status === "paid")}</strong></article>
      </div>
      <h3>Referral attribution</h3><div className="student-table-wrap"><table className="student-directory-table"><thead><tr><th>Referring student</th><th>New student</th><th>Referral code</th><th>Date</th><th>Status</th></tr></thead><tbody>
      {referralRows.map(r=>{const linkedCommissions=commissionRows.filter(c=>c.referred_student_id===r.referred_student_id);const referralStatus=linkedCommissions.some(c=>c.status==="paid")?"Commission paid":linkedCommissions.some(c=>c.status==="earned")?"Earned — awaiting payment":"Pending eligible verified payment";return <tr key={r.id}><td>{studentProfiles.find(p=>p.id===r.referrer_student_id)?.full_name||r.referrer_student_id.slice(0,8)}</td><td>{studentProfiles.find(p=>p.id===r.referred_student_id)?.full_name||r.referred_student_id.slice(0,8)}</td><td>{r.referral_code}</td><td>{new Date(r.created_at).toLocaleDateString()}</td><td>{referralStatus}</td></tr>;})}
      {!referralRows.length&&<tr><td colSpan="5">No referrals recorded yet.</td></tr>}</tbody></table></div>
      <h3>Commission ledger & payment control</h3><div className="student-table-wrap"><table className="student-directory-table"><thead><tr><th>Referring student</th><th>Referred student</th><th>Tuition paid</th><th>Commission (10%)</th><th>Status</th><th>Payment method</th><th>Transaction reference</th><th>Date paid</th><th>Action</th></tr></thead><tbody>
      {commissionRows.map(c=><tr key={c.id}><td>{studentProfiles.find(p=>p.id===c.referrer_student_id)?.full_name||c.referrer_student_id.slice(0,8)}</td><td>{studentProfiles.find(p=>p.id===c.referred_student_id)?.full_name||c.referred_student_id.slice(0,8)}</td><td>{Number(c.payment_amount).toLocaleString()} {c.currency}</td><td>{Number(c.commission_amount).toLocaleString()} {c.currency}</td><td>{c.status==="earned"?"Earned — awaiting payment":c.status==="paid"?"Paid":c.status}</td><td>{c.payout_method||"—"}</td><td>{c.payout_reference||"—"}</td><td>{c.paid_at?new Date(c.paid_at).toLocaleDateString():"—"}</td><td>{c.status==="earned"?<button disabled={busy} onClick={()=>markReferralCommissionPaid(c.id)}>Record payment</button>:"—"}</td></tr>)}
      {!commissionRows.length&&<tr><td colSpan="9">No commissions recorded yet.</td></tr>}</tbody></table></div>
      <p className="muted">Only verified Intermediate and Master Class payments generate a 10% commission. Beginner payments do not qualify. The administrator must make the actual payment first, then record its method and transaction reference here. Student accounts cannot edit commission amounts or payment status.</p>
      <button className="secondary" onClick={refresh}>Refresh referral records</button></>}
    {tab==="CAG Earnings Management"&&<>
      <h2>CAG Student Earnings Management</h2>
      <p className="muted">One administrator view for both income streams. CALS and CARE ledgers remain separately recorded. CARE commission is 10% of the actual service fee collected by CARE, not property price or total rent.</p>
      <div className="cards">
        <article className="card"><h3>CARE referrals</h3><strong>{careReferralRows.length}</strong></article>
        <article className="card"><h3>CARE commissions earned</h3><strong>{formatCommissionTotals(careCommissionRows,c=>c.status==="earned"||c.status==="paid")}</strong></article>
        <article className="card"><h3>CARE awaiting payment</h3><strong>{formatCommissionTotals(careCommissionRows,c=>c.status==="earned")}</strong></article>
        <article className="card"><h3>CARE already paid</h3><strong>{formatCommissionTotals(careCommissionRows,c=>c.status==="paid")}</strong></article>
      </div>
      <h3>CARE Student Property Ambassador referrals</h3>
      <div className="student-table-wrap"><table className="student-directory-table"><thead><tr><th>Student</th><th>Client</th><th>Phone</th><th>Service</th><th>Location</th><th>Date</th><th>Status</th><th>Admin Note</th><th>Review</th></tr></thead><tbody>
        {careReferralRows.map(row=><tr key={row.id}><td>{studentProfiles.find(p=>p.id===row.referrer_student_id)?.full_name||row.referrer_student_id.slice(0,8)}</td><td>{row.client_name}</td><td>{row.client_phone}</td><td>{row.service_type}</td><td>{row.property_location}</td><td>{new Date(row.created_at).toLocaleDateString()}</td><td>{row.status}</td><td><label className="muted">Administrator note<textarea rows="2" maxLength="1000" value={careAdminNotes[row.id]??row.admin_note??""} onChange={e=>setCareAdminNotes(v=>({...v,[row.id]:e.target.value}))} placeholder="Add review notes for this referral"/></label></td><td>{(({submitted:["contacted","rejected","duplicate"],contacted:["qualified","rejected","duplicate"],qualified:["converted","rejected","duplicate"]})[row.status]||[]).length?<div className="admin-actions">{(({submitted:["contacted","rejected","duplicate"],contacted:["qualified","rejected","duplicate"],qualified:["converted","rejected","duplicate"]})[row.status]||[]).map(action=><button key={action} className={action==="rejected"||action==="duplicate"?"secondary":""} disabled={busy} onClick={()=>reviewCareReferral(row,action)}>{({contacted:"Contacted",qualified:"Qualified",converted:"Converted",rejected:"Reject",duplicate:"Duplicate"})[action]}</button>)}</div>:row.status==="converted"&&!careCommissionRows.some(c=>c.care_referral_id===row.id)?<label className="secondary" style={{display:"inline-block",padding:"8px",borderRadius:"8px",cursor:"pointer"}}>Upload receipt & record 10%<input type="file" accept="application/pdf,image/jpeg,image/png" disabled={busy} style={{display:"block",maxWidth:"190px",marginTop:"6px"}} onChange={e=>recordCareCommission(row,e.target.files?.[0],e.target)}/></label>:"—"}</td></tr>)}
        {!careReferralRows.length&&<tr><td colSpan="9">No CARE referrals submitted yet.</td></tr>}
      </tbody></table></div>
      <h3>CARE commission ledger & manual payment control</h3>
      <div className="student-table-wrap"><table className="student-directory-table"><thead><tr><th>Student</th><th>Client</th><th>CARE service fee received</th><th>Commission (10%)</th><th>Status</th><th>Payment method</th><th>Reference</th><th>Receipt evidence</th><th>Action</th></tr></thead><tbody>
        {careCommissionRows.map(c=>{const lead=careReferralRows.find(r=>r.id===c.care_referral_id);return <tr key={c.id}><td>{studentProfiles.find(p=>p.id===c.referrer_student_id)?.full_name||c.referrer_student_id.slice(0,8)}</td><td>{lead?.client_name||c.care_referral_id.slice(0,8)}</td><td>{Number(c.collected_service_fee).toLocaleString()} {c.currency}</td><td>{Number(c.commission_amount).toLocaleString()} {c.currency}</td><td>{c.status}</td><td>{c.payout_method||"—"}</td><td>{c.payout_reference||"—"}</td><td>{c.evidence_path?<button className="secondary" disabled={busy} onClick={()=>openCareEvidence(c.evidence_path)}>View receipt</button>:"Missing"}</td><td>{c.status==="earned"?<button disabled={busy} onClick={()=>markCareCommissionPaid(c.id)}>Record payment</button>:"—"}</td></tr>;})}
        {!careCommissionRows.length&&<tr><td colSpan="9">No CARE commissions recorded yet.</td></tr>}
      </tbody></table></div>
      <h3>Combined CAG earnings snapshot</h3>
      <div className="cards">
        <article className="card"><h4>CALS commissions</h4><strong>{formatCommissionTotals(commissionRows,c=>c.status==="earned"||c.status==="paid")}</strong></article>
        <article className="card"><h4>CARE commissions</h4><strong>{formatCommissionTotals(careCommissionRows,c=>c.status==="earned"||c.status==="paid")}</strong></article>
        <article className="card"><h4>Combined outstanding</h4><strong>{formatCommissionTotals([...commissionRows,...careCommissionRows],c=>c.status==="earned")}</strong></article>
      </div>
      <button className="secondary" onClick={refresh}>Refresh CAG earnings</button>
    </>}
    {tab==="Overview"&&<div className="cards">
      <article className="card"><h3>Courses</h3><strong>{courses.length}</strong><p>Course records</p></article>
      <article className="card"><h3>Payments</h3><strong>{payments.length}</strong><p>Payment submissions</p></article>
      <article className="card"><h3>Messages</h3><strong>{messages.length}</strong><p>Contact messages</p></article>
    </div>}
    {tab==="Courses"&&<><h2>{t("Add a course")}</h2><form className="admin-form" onSubmit={addCourse}>
      <input value={title} onChange={e=>setTitle(e.target.value)} placeholder={t("Course title")} required/>
      <textarea value={summary} onChange={e=>setSummary(e.target.value)} placeholder={t("Short course description")}/>
      <select value={department} onChange={e=>setDepartment(e.target.value)}>
        {["Leadership & Management","Public Speaking & Communication","Entrepreneurship & Business Development","Sales & Marketing","Digital & Technology Skills","Personal Development & Purpose","Financial Education"].map(item=><option key={item}>{item}</option>)}
      </select>
      <select value={level} onChange={e=>{setLevel(e.target.value);setFeeType(e.target.value==="Beginner"?"Free":"Paid");}}>
        <option value="Beginner">Beginner level — Free</option><option value="Intermediate">Intermediate level — Paid</option><option value="Master Class">Master Class level — Paid</option>
      </select>
      <select value={feeType} onChange={e=>setFeeType(e.target.value)}>
        <option value="Free">Free course</option><option value="Paid">Paid course</option>
      </select>
      {feeType === "Paid" && <input type="number" min="0" step="1" value={feeAmount} onChange={e=>setFeeAmount(e.target.value)} placeholder="Course fee in XAF (optional until confirmed)"/>}
      <input value={duration} onChange={e=>setDuration(e.target.value)} placeholder="Course duration (e.g. 3 weeks)"/>
      <button className="cta" disabled={busy}>Publish course</button>
    </form><h2>Existing courses</h2>{courses.map(c=><div className="admin-row" key={c.id}><b>{c.title}</b><span>{c.level || "Beginner"} · {c.fee_type || "Paid"} · {c.published?"Published":"Draft"}</span></div>)}
    <h2>Lesson management</h2>
    <p>Select a course, then add its lessons in teaching order.</p>
    {courses.find(c=>c.id===selectedCourse)?.title?.toLowerCase().includes("foundations of transformational leadership") && <div className="notice">
      <b>Flagship course curriculum upgrade</b>
      <p>Expand the three short lesson notes into a structured 10-lesson learning programme with detailed explanations, practical examples and reflection activities.</p>
      <button className="cta" type="button" disabled={busy} onClick={expandFoundationCurriculum}>Expand to 10 detailed lessons</button>
    </div>}
    <form className="admin-form" onSubmit={addLesson}>
      <select value={selectedCourse} onChange={e=>setSelectedCourse(e.target.value)} required>
        <option value="">Choose a course</option>
        {courses.map(course=><option key={course.id} value={course.id}>{course.title}</option>)}
      </select>
      <input value={lessonTitle} onChange={e=>setLessonTitle(e.target.value)} placeholder="Lesson title" required/>
      <textarea value={lessonContent} onChange={e=>setLessonContent(e.target.value)} placeholder="Lesson content or learning notes" rows="5"/>
      <input value={lessonVideo} onChange={e=>setLessonVideo(e.target.value)} placeholder="Optional video URL (https://...)"/>
      <button className="cta" disabled={busy || !selectedCourse}>Add lesson</button>
    </form>
    <h2>Existing lessons</h2>
    {lessons.filter(x=>!selectedCourse || x.course_id===selectedCourse).length ? lessons.filter(x=>!selectedCourse || x.course_id===selectedCourse).map(lesson=><div className="admin-row" key={lesson.id}>
      <div><b>{lesson.position}. {lesson.title}</b><p>{courses.find(x=>x.id===lesson.course_id)?.title || "Course"}</p></div>
      <button className="secondary" disabled={busy} onClick={()=>deleteLesson(lesson.id)}>Delete</button>
    </div>) : <p>No lessons added yet.</p>}
    </>}
    {tab==="Examinations"&&<><h2>Create a course examination</h2>
      <form className="admin-form" onSubmit={createExam}>
        <select value={examCourse} onChange={e=>setExamCourse(e.target.value)} required><option value="">Choose a course</option>{courses.map(c=><option key={c.id} value={c.id}>{c.title}</option>)}</select>
        <input value={examTitle} onChange={e=>setExamTitle(e.target.value)} placeholder="Examination title" required/>
        <textarea value={examInstructions} onChange={e=>setExamInstructions(e.target.value)} placeholder="Instructions for students"/>
        <button className="cta" disabled={busy}>Create examination</button>
      </form>
      <h2>Existing examinations</h2>
      {exams.length ? exams.map(ex=><div className="admin-row" key={ex.id}>
        <div><b>{ex.title}</b><p>{courses.find(c=>c.id===ex.course_id)?.title || "Course"} · {ex.published?"Published":"Draft"}</p></div>
        {ex.published ? <button className="secondary" disabled={busy} onClick={()=>unpublishExam(ex.id)}>Unpublish</button> : <button disabled={busy} onClick={()=>publishExam(ex.id)}>Publish</button>}
      </div>) : <p>No examinations created yet.</p>}
      <h2>Add examination questions</h2>
      <form className="admin-form" onSubmit={addExamQuestion}>
        <select value={selectedExam} onChange={e=>setSelectedExam(e.target.value)} required><option value="">Choose an examination</option>{exams.map(ex=><option key={ex.id} value={ex.id}>{ex.title} — {courses.find(c=>c.id===ex.course_id)?.title || "Course"}</option>)}</select>
        <textarea value={examQuestionText} onChange={e=>setExamQuestionText(e.target.value)} placeholder="Write the question" required/>
        {examOptions.map((option,i)=><input key={i} value={option} onChange={e=>setExamOptions(prev=>prev.map((v,j)=>j===i?e.target.value:v))} placeholder={"Option "+String.fromCharCode(65+i)} required/>)}
        <label>Correct answer</label><select value={examCorrectOption} onChange={e=>setExamCorrectOption(e.target.value)}><option value="0">Option A</option><option value="1">Option B</option><option value="2">Option C</option><option value="3">Option D</option></select>
        <input type="number" min="1" value={examPoints} onChange={e=>setExamPoints(e.target.value)} placeholder="Question points"/>
        <button className="cta" disabled={busy || !selectedExam}>Add question</button>
      </form>
      <button className="secondary" type="button" disabled={busy || !selectedExam} onClick={generateExamQuestions}>Generate questions from course lessons (up to 20)</button>
      <button className="cta" type="button" disabled={busy || !selectedExam} onClick={replaceWithDistinctQuestions}>Replace with 20 distinct examination questions</button>
      <p className="muted">This free basic generator builds questions from your lesson notes. Review the questions before publishing. AI-powered generation can be added later.</p>
      <div className="admin-row"><div><b>Review saved questions</b><p>{selectedExam ? reviewQuestions.length + " question(s) saved for this examination." : "Choose an examination above to view its questions."}</p></div><button className="secondary" type="button" disabled={!selectedExam || reviewBusy || busy} onClick={()=>loadExamQuestions()}>{reviewBusy ? "Loading..." : "Refresh questions"}</button></div>
      {reviewBusy ? <p>Loading saved questions...</p> : reviewQuestions.length ? reviewQuestions.map((q,index)=><article className="admin-row" key={q.id}><div><b>Question {index+1}. {q.question}</b><ol type="A">{(Array.isArray(q.options) ? q.options : []).map((option,i)=><li key={i}><span>{option}</span>{i===Number(q.correct_option) ? " — Correct answer" : ""}</li>)}</ol><small>{q.points} point(s)</small></div></article>) : selectedExam ? <p>No questions found for this examination yet. Generate or add questions above.</p> : null}
      <p className="muted">The correct answer is stored privately in Supabase. Students only receive the question and answer choices. Every course uses a 70% pass mark unless its course settings specify otherwise.</p>
      <hr/>
      <h2>Programme Final Examinations</h2>
      <p className="muted">Manage unified examinations for complete programmes here. Select a programme examination to load and edit its saved questions. Keep it in Draft until reviewed.</p>
      <select value={selectedProgrammeExam} onChange={e=>loadProgrammeExamQuestions(e.target.value)}>
        <option value="">Choose a programme examination</option>
        {academicProgrammes.filter(p=>p.programme_exams?.length).map(p=>p.programme_exams.map(ex=><option key={ex.id} value={ex.id}>{p.department} — {p.level}: {ex.title}</option>))}
      </select>
      {selectedProgrammeExam&&<div className="admin-row">
        <div><b>Selected programme examination</b><p>{academicProgrammes.flatMap(p=>p.programme_exams||[]).find(ex=>ex.id===selectedProgrammeExam)?.title||"Programme examination"} · {programmeExamQuestions.length} question(s) loaded</p></div>
        <button className="secondary" disabled={busy} onClick={()=>setProgrammeExamPublished(selectedProgrammeExam,!academicProgrammes.flatMap(p=>p.programme_exams||[]).find(ex=>ex.id===selectedProgrammeExam)?.published)}>{academicProgrammes.flatMap(p=>p.programme_exams||[]).find(ex=>ex.id===selectedProgrammeExam)?.published?"Unpublish examination":"Publish examination"}</button>
      </div>}
      {selectedProgrammeExam&&<div className="admin-actions" style={{marginTop:12}}>
        <button type="button" className="secondary" disabled={!programmeExamQuestions.length||programmeExamReviewBusy} onClick={()=>{setProgrammeExamPreviewAnswers({});setProgrammeExamPreviewOpen(v=>!v);}}>{programmeExamPreviewOpen?"Close student preview":"Preview as student"}</button>
      </div>}
      {selectedProgrammeExam&&programmeExamPreviewOpen&&<section className="admin-card" style={{marginTop:20}}>
        <h3>Student Examination Preview</h3>
        <p className="muted">This private preview shows the questions and answer choices as a student would see them. It does not publish the examination, reveal correct answers, or submit an attempt.</p>
        <h4>{academicProgrammes.flatMap(p=>p.programme_exams||[]).find(ex=>ex.id===selectedProgrammeExam)?.title||"Programme Final Examination"}</h4>
        {programmeExamQuestions.map((q,index)=><article className="exam-question" key={q.id}>
          <b>{index+1}. {q.question}</b>
          {(Array.isArray(q.options)?q.options:[]).map((option,optionIndex)=><label key={optionIndex}>
            <input type="radio" name={"preview-"+q.id} checked={programmeExamPreviewAnswers[q.id]===optionIndex} onChange={()=>setProgrammeExamPreviewAnswers(v=>({...v,[q.id]:optionIndex}))}/>
            {String.fromCharCode(65+optionIndex)}. {option}
          </label>)}
        </article>)}
        <p className="muted">Preview only · {programmeExamQuestions.length} question(s) · {Object.keys(programmeExamPreviewAnswers).length} answered in this preview.</p>
      </section>}
      {selectedProgrammeExam&&<section className="admin-card" style={{marginTop:20}}>
        <h3>Programme Examination — Review and Edit Questions</h3>
        <p className="muted">Check each question, four options and correct answer. Save each edited question individually.</p>
        {programmeExamReviewBusy?<p>Loading questions…</p>:programmeExamQuestions.length?programmeExamQuestions.map(q=><article className="admin-row" key={q.id} style={{display:"block",marginBottom:14}}>
          <b>Question {q.position}</b>
          <label>Question text<textarea value={q.question||""} onChange={e=>editProgrammeQuestion(q.id,"question",e.target.value)} rows={2}/></label>
          {(q.options||[]).map((option,i)=><label key={i}>Option {String.fromCharCode(65+i)}<input value={option||""} onChange={e=>editProgrammeQuestion(q.id,"options",(q.options||[]).map((v,n)=>n===i?e.target.value:v))}/></label>)}
          <label>Correct answer<select value={String(q.correct_option)} onChange={e=>editProgrammeQuestion(q.id,"correct_option",Number(e.target.value))}>{(q.options||[]).map((option,i)=><option value={i} key={i}>{String.fromCharCode(65+i)} — {option}</option>)}</select></label>
          <label>Points<input type="number" min="1" value={q.points||1} onChange={e=>editProgrammeQuestion(q.id,"points",Number(e.target.value))}/></label>
          <button disabled={busy} onClick={()=>saveProgrammeQuestion(q)}>Save question {q.position}</button>
        </article>):<p>No questions are saved for this examination yet.</p>}
      </section>}
    </>}
    {tab==="Programmes"&&<><h2>Unified Academic Programmes</h2>
      <p className="muted">Manage release status for each department and level. A programme must be fully reviewed before publication.</p>
      {academicProgrammes.length?academicProgrammes.map(p=><article className="admin-row" key={p.id}>
        <div><b>{p.title}</b><p>{p.department} · {p.level} · {p.programme_courses?.length||0} course(s) · {p.pass_mark}% pass mark</p>
          <small>{p.programme_exams?.[0]?.title||"No general examination"} · {p.programme_exams?.[0]?.programme_exam_questions?.length||0} question(s) · {p.programme_exams?.[0]?.published?"Exam published":"Exam draft"}</small>
          <p>Programme status: <b>{p.published?"Published":"Draft"}</b></p>
        </div><div className="admin-actions">
          <button disabled={busy||(!p.published&&(!p.programme_exams?.[0]?.published||(p.programme_exams?.[0]?.programme_exam_questions?.length||0)<1))} onClick={()=>setProgrammePublished(p.id,!p.published)}>{p.published?"Unpublish programme":"Publish programme"}</button>
        </div>
      </article>):<p>No programme records found.</p>}
    </>}

    {tab==="Assignments"&&<><div className="assignment-review-heading"><div><h2>Programme Assignment Reviews</h2><p>Read each learner's work, provide clear feedback and approve only when the required work meets the programme standard.</p></div><span className="badge level">{programmeSubmissions.length} submissions</span></div>
      {programmeSubmissions.length?programmeSubmissions.map(s=><article className="assignment-review-card" key={s.id}>
        <div className="assignment-review-meta"><span className={"submission-status "+(s.status||"submitted")}>{s.status==="accepted"?"Approved":s.status==="revision_required"?"Changes requested":s.status==="under_review"?"Under review":"Awaiting review"}</span><small>{s.submitted_at?"Submitted "+new Date(s.submitted_at).toLocaleString():"Submission date unavailable"}</small></div>
        <h3>{s.programme_assignments?.title||"Programme assignment"}</h3>
        <p><b>Learner:</b> {s.profiles?.full_name||"Student"} · <b>Programme:</b> {s.programme_assignments?.academic_programmes?.title||"Programme"}</p>
        <p><b>Department / level:</b> {s.programme_assignments?.academic_programmes?.department||"—"} · {s.programme_assignments?.academic_programmes?.level||"—"}</p>
        <div className="assignment-submission-text">{s.submission_text||"No written response provided."}</div>
        {s.file_path&&<p><b>Attachment:</b> <button className="text-button" disabled={openingFile===s.file_path} onClick={()=>openAssignmentFile(s.file_path)}>{openingFile===s.file_path?"Preparing secure link...":"View submitted attachment"}</button></p>}
        {s.feedback&&<div className="submission-feedback"><b>Previous administrator feedback:</b><p>{s.feedback}</p></div>}
        <label className="review-feedback-label" htmlFor={"review-feedback-"+s.id}>Feedback to learner</label>
        <textarea id={"review-feedback-"+s.id} className="review-feedback-input" value={reviewFeedback[s.id]??s.feedback??""} onChange={e=>setReviewFeedback(v=>({...v,[s.id]:e.target.value}))} placeholder="Write specific feedback, strengths and any improvements required..."/>
        <div className="admin-actions">
          <button disabled={busy} onClick={()=>reviewProgrammeSubmission(s.id,"accepted",reviewFeedback[s.id]??"Your assignment has met the programme requirements. Well done.")}>Approve assignment</button>
          <button className="secondary" disabled={busy||!(reviewFeedback[s.id]??s.feedback??"").trim()} onClick={()=>reviewProgrammeSubmission(s.id,"revision_required",reviewFeedback[s.id]??s.feedback)}>Request improvements</button>
          <button className="secondary" disabled={busy} onClick={()=>reviewProgrammeSubmission(s.id,"under_review",reviewFeedback[s.id]??s.feedback??"Your submission is being reviewed.")}>Mark under review</button>
        </div>
      </article>):<p>No programme assignment submissions yet. New learner submissions will appear here.</p>}
    </>}
    {tab==="Payments"&&(payments.length?payments.map(p=><div className="admin-row" key={p.id}>
      <div><b>{p.course_title||p.course_code||"Course payment"}</b><p>{p.amount} {p.currency} · {p.country} · {p.transaction_reference}</p><small>Status: {p.status}</small>{p.proof_file_path&&<p><button className="text-button" disabled={openingPaymentProof===p.proof_file_path} onClick={()=>openPaymentProof(p.proof_file_path)}>{openingPaymentProof===p.proof_file_path?"Preparing secure link...":"View payment receipt"}</button></p>}</div>
      {p.status==="pending"&&<div className="admin-actions"><button onClick={()=>reviewPayment(p,"approved")} disabled={busy}>Approve</button><button onClick={()=>reviewPayment(p,"rejected")} disabled={busy}>Reject</button></div>}
    </div>):<p>No payment submissions found.</p>)}
    {tab==="Messages"&&(messages.length?messages.map(m=><div className="admin-row" key={m.id}><div><b>{m.subject||"Website enquiry"}</b><p>{m.name} · {m.email}</p><p>{m.message}</p></div></div>):<p>No contact messages found.</p>)}
    <button className="secondary" onClick={refresh}>Refresh records</button>
  </section>;
}


function ProgrammeCatalogue({ session, language="en", onLogin }) {
  const t = (text) => translations[language]?.[text] || text;
  const [programmes,setProgrammes]=useState([]); const [busy,setBusy]=useState(false); const [notice,setNotice]=useState(""); const [assignmentFiles,setAssignmentFiles]=useState({}); const [openingFile,setOpeningFile]=useState("");
  const [selectedPaid,setSelectedPaid]=useState(null); const [country,setCountry]=useState("Equatorial Guinea"); const [transactionReference,setTransactionReference]=useState(""); const [proofFile,setProofFile]=useState(null); const [myPayments,setMyPayments]=useState([]);
  const [displayCurrency,setDisplayCurrency]=useState("XAF"); const [exchangeRates,setExchangeRates]=useState(null); const [rateUpdated,setRateUpdated]=useState(""); const [rateNotice,setRateNotice]=useState("Loading exchange rates...");
  const currencyOptions=[["XAF","Central African CFA franc"],["NGN","Nigerian naira"],["GHS","Ghanaian cedi"],["USD","US dollar"],["EUR","Euro"],["GBP","British pound"],["ZAR","South African rand"],["KES","Kenyan shilling"],["UGX","Ugandan shilling"],["CAD","Canadian dollar"],["AUD","Australian dollar"],["INR","Indian rupee"]];
  useEffect(()=>{load();},[]);
  useEffect(()=>{
    let active=true;
    const cacheKey="cag_xaf_currency_rates_v1";
    async function loadRates(){
      try{
        const cached=JSON.parse(localStorage.getItem(cacheKey)||"null");
        if(cached?.rates?.XAF&&cached?.rates?.NGN&&cached?.nextUpdate>Date.now()){
          if(active){setExchangeRates(cached.rates);setRateUpdated(cached.updated||"");setRateNotice("");}
          return;
        }
      }catch(_){}
      try{
        const response=await fetch("https://open.er-api.com/v6/latest/USD");
        if(!response.ok)throw new Error("Exchange-rate service is temporarily unavailable.");
        const payload=await response.json();
        if(payload.result!=="success"||!payload.rates?.XAF||!payload.rates?.NGN)throw new Error("Exchange-rate data is incomplete.");
        const next={rates:payload.rates,updated:payload.time_last_update_utc||"",nextUpdate:(Number(payload.time_next_update_unix)||0)*1000};
        try{localStorage.setItem(cacheKey,JSON.stringify(next));}catch(_){}
        if(active){setExchangeRates(next.rates);setRateUpdated(next.updated);setRateNotice("");}
      }catch(error){if(active)setRateNotice("Exchange rates could not be loaded. Official prices remain available in XAF.");}
    }
    loadRates();
    return ()=>{active=false;};
  },[]);
  function convertXaf(amount,currency=displayCurrency){
    if(currency==="XAF")return Number(amount||0);
    const xafPerUsd=Number(exchangeRates?.XAF||0),targetPerUsd=Number(exchangeRates?.[currency]||0);
    return xafPerUsd>0&&targetPerUsd>0?Number(amount||0)*targetPerUsd/xafPerUsd:null;
  }
  function formatLocalPrice(amount,currency=displayCurrency){
    const converted=convertXaf(amount,currency);
    if(converted===null)return "Rate unavailable";
    try{return new Intl.NumberFormat(language==="fr"?"fr-FR":language==="es"?"es-ES":language==="pt"?"pt-PT":"en-US",{style:"currency",currency,maximumFractionDigits:currency==="XAF"?0:2}).format(converted);}
    catch(_){return converted.toLocaleString()+" "+currency;}
  }
  useEffect(()=>{if(session)loadMyPayments();},[session]);
  async function loadMyPayments(){const {data}=await supabase.from("payment_submissions").select("id,programme_id,course_title,amount,currency,status,transaction_reference,created_at").eq("user_id",session.user.id).not("programme_id","is",null).order("created_at",{ascending:false});setMyPayments(data||[]);}
  async function load(){
    const {data,error}=await supabase.from("academic_programmes").select("id,department,level,title,description,fee_amount,fee_currency,pass_mark,programme_courses(course_id,courses(title,summary,duration,translations))").eq("published",true).order("department").order("level");
    if(error){setNotice("Programmes could not be loaded: "+error.message);return;} setProgrammes(data||[]);
  }
  async function enrol(programme){
    if(!session){onLogin();return;} setBusy(true);setNotice("");
    const {error}=await supabase.rpc("enroll_in_programme",{p_programme_id:programme.id}); setBusy(false);
    if(error){setNotice(error.message);return;} setNotice("You are enrolled in this "+programme.level+" programme. All courses in this pathway are now available in your Student Dashboard.");
  }
  async function submitProgrammePayment(){
    if(!session){onLogin();return;}
    if(!selectedPaid||!transactionReference.trim()||!proofFile){setNotice("Please enter the transaction reference and attach your payment receipt.");return;}
    if(proofFile.size>10*1024*1024){setNotice("Payment receipts must be 10 MB or smaller.");return;}
    if(!["application/pdf","image/jpeg","image/png"].includes(proofFile.type)){setNotice("Please upload a PDF, JPG or PNG payment receipt.");return;}
    const isEG=country==="Equatorial Guinea"; const method=isEG?"Muni Dinero":"MTN Mobile Money";
    setBusy(true);setNotice("");
    const safeName=proofFile.name.replace(/[^a-zA-Z0-9._-]/g,"_");
    const path=session.user.id+"/"+selectedPaid.id+"/"+Date.now()+"-"+safeName;
    const {error:uploadError}=await supabase.storage.from("Payment-proofs").upload(path,proofFile,{upsert:false});
    if(uploadError){setBusy(false);setNotice("Receipt upload failed: "+uploadError.message);return;}
    const {error}=await supabase.from("payment_submissions").insert({user_id:session.user.id,programme_id:selectedPaid.id,course_title:selectedPaid.title,course_code:selectedPaid.id,country,payment_method:method,amount:Number(selectedPaid.fee_amount),currency:selectedPaid.fee_currency|| (isEG?"XAF":"XAF"),transaction_reference:transactionReference.trim(),proof_file_path:path,status:"pending"});
    setBusy(false);
    if(error){await supabase.storage.from("Payment-proofs").remove([path]);setNotice("Payment submission failed: "+error.message);return;}
    setNotice("Payment submitted for verification. Programme access will be activated after CAG confirms your payment.");
    setSelectedPaid(null);setTransactionReference("");setProofFile(null);loadMyPayments();
  }
  return <section className="programme-panel"><h2>{t("Unified Department Programmes")}</h2><p className="muted">{t("Each department has one Beginner, Intermediate and Master Class pathway. Each level has one shared examination and one certificate.")}</p>
    <article className="programme-card currency-display-card"><h3>International course price display</h3><p>All CALS programme fees remain officially set in XAF. Choose a currency to see an estimated equivalent using the latest available daily reference rate.</p><label htmlFor="cals-display-currency">Display course prices in</label><select id="cals-display-currency" value={displayCurrency} onChange={e=>setDisplayCurrency(e.target.value)}>{currencyOptions.map(([code,name])=><option key={code} value={code}>{name} ({code})</option>)}</select>{rateNotice?<p className="muted">{rateNotice}</p>:<p className="muted">Rates updated: {rateUpdated}. Estimates only; your bank or payment provider may apply a different rate or fees. Rates by <a href="https://www.exchangerate-api.com" target="_blank" rel="noreferrer">ExchangeRate-API</a>.</p>}</article>
    {notice&&<p className="message">{notice}</p>}
    {selectedPaid&&<article className="programme-card payment-card"><h3>Payment for {selectedPaid.title}</h3><p>Official course fee: <b>{Number(selectedPaid.fee_amount).toLocaleString()} {selectedPaid.fee_currency||"XAF"}</b>{(selectedPaid.fee_currency||"XAF")==="XAF"&&displayCurrency!=="XAF"&&<> · Estimated equivalent: <b>{formatLocalPrice(selectedPaid.fee_amount)}</b></>}</p><p className="muted">The amount due and recorded by CAG remains the official XAF price. The converted amount is an estimate only.</p><p>Account holder: <b>Awah Clinton Akwa</b>.</p><label>Country</label><select value={country} onChange={e=>setCountry(e.target.value)}><option>Equatorial Guinea</option><option>Cameroon</option></select><p><b>{country==="Cameroon"?"MTN Mobile Money":"Muni Dinero"}:</b> {country==="Cameroon"?"+237 653 702 005":"+240 555 536 051"}</p><label>Transaction reference</label><input value={transactionReference} onChange={e=>setTransactionReference(e.target.value)} placeholder="Enter transfer transaction reference"/><label>Upload receipt or proof of payment</label><input type="file" accept=".jpg,.jpeg,.png,.pdf" onChange={e=>setProofFile(e.target.files?.[0]||null)}/><p className="muted">Never enter your mobile money PIN or OTP. CAG will review your receipt before activating access.</p><button disabled={busy} onClick={submitProgrammePayment}>{busy?"Submitting...":"Submit payment for verification"}</button><button className="secondary" disabled={busy} onClick={()=>setSelectedPaid(null)}>Cancel</button></article>}
    {myPayments.length>0&&<article className="programme-card"><h3>Your payment submissions</h3>{myPayments.map(x=><p key={x.id}><b>{programmes.find(p=>p.id===x.programme_id)?.title||x.course_title||"Programme"}</b> — {Number(x.amount||0).toLocaleString()} {x.currency||"XAF"} — <b>{x.status==="pending"?"Awaiting verification":x.status==="approved"?"Approved":x.status==="rejected"?"Rejected":x.status}</b><br/><small>Reference: {x.transaction_reference||"Not provided"} · {new Date(x.created_at).toLocaleDateString()}</small></p>)}</article>}
    {programmes.length===0?<p className="muted">{t("No programmes have been released yet.")}</p>:programmes.map(p=><article className="programme-card" key={p.id}>
      <div className="programme-card-head"><span className="badge level">{p.level}</span><span className={Number(p.fee_amount||0)===0?"badge free":"badge paid"}>{Number(p.fee_amount||0)===0?"FREE":"PAID PROGRAMME"}</span></div>
      <h3>{p.title}</h3><p>{p.description}</p><p><b>{p.programme_courses?.length||0} courses in this pathway</b> · Pass mark: {p.pass_mark}%</p>{Number(p.fee_amount||0)>0&&<p className="programme-price"><b>Course fee: {Number(p.fee_amount).toLocaleString()} {p.fee_currency||"XAF"}</b>{(p.fee_currency||"XAF")==="XAF"&&displayCurrency!=="XAF"&&<> · Approx. {formatLocalPrice(p.fee_amount)}</>}</p>}
      <ul>{(p.programme_courses||[]).sort((a,b)=>a.position-b.position).map(x=><li key={x.course_id}>{x.courses?.translations?.[language]?.title || x.courses?.title}</li>)}</ul>
      <button disabled={busy} onClick={()=>Number(p.fee_amount||0)===0?enrol(p):(session?setSelectedPaid(p):onLogin())}>{Number(p.fee_amount||0)===0?"Enrol in free programme":"Pay and submit receipt"}</button>
    </article>)}
  </section>;
}

function ProgrammeStudentArea({session,language="en",go,openLearning}) {
  const t = (key) => translations[language]?.[key] || key;
  const [rows,setRows]=useState([]); const [assignments,setAssignments]=useState([]); const [submissions,setSubmissions]=useState([]);
  const [exam,setExam]=useState(null); const [questions,setQuestions]=useState([]); const [answers,setAnswers]=useState({});
  const [examResult,setExamResult]=useState(null); const [drafts,setDrafts]=useState({}); const [progress,setProgress]=useState({});
  const [certificates,setCertificates]=useState({}); const [studentName,setStudentName]=useState("");
  const [busy,setBusy]=useState(false); const [notice,setNotice]=useState(""); const [assignmentFiles,setAssignmentFiles]=useState({}); const [openingFile,setOpeningFile]=useState("");
  useEffect(()=>{load();},[session?.user?.id]);
  async function load(){
    if(!session?.user?.id)return;
    const {data,error}=await supabase.from("programme_enrollments").select("id,status,payment_status,programme_id,academic_programmes(id,title,department,level,pass_mark,programme_courses(course_id,courses(id,title,translations)))").eq("student_id",session.user.id).order("enrolled_at",{ascending:false});
    if(error){setNotice(error.message);return;} setRows(data||[]);
    const ids=(data||[]).map(x=>x.programme_id);
    const [{data:profileData},{data:certificateData}] = await Promise.all([
      supabase.from("profiles").select("full_name").eq("id",session.user.id).maybeSingle(),
      ids.length ? supabase.from("programme_certificates").select("programme_id,certificate_code,issued_at").eq("student_id",session.user.id).in("programme_id",ids) : Promise.resolve({data:[]})
    ]);
    setStudentName(profileData?.full_name || session.user.user_metadata?.full_name || session.user.email || "Successful Learner");
    const certificateMap={}; (certificateData||[]).forEach(c=>certificateMap[c.programme_id]=c); setCertificates(certificateMap);
    if(!ids.length){setAssignments([]);setSubmissions([]);setProgress({});return;}
    const progressResults=await Promise.all(ids.map(id=>supabase.rpc("get_programme_student_status",{p_programme_id:id})));
    const nextProgress={}; ids.forEach((id,index)=>{if(!progressResults[index].error)nextProgress[id]=progressResults[index].data;}); setProgress(nextProgress);
    const [a,s]=await Promise.all([
      supabase.from("programme_assignments").select("id,programme_id,title,instructions,position,required,translations").in("programme_id",ids).order("position"),
      supabase.from("programme_assignment_submissions").select("id,assignment_id,status,feedback,submitted_at").eq("student_id",session.user.id)
    ]);
    if(a.error)setNotice(a.error.message);else setAssignments(a.data||[]); if(s.error)setNotice(s.error.message);else setSubmissions(s.data||[]);
  }
  async function submitAssignment(id){
    const textValue=drafts[id]||""; const file=assignmentFiles[id];
    if(!textValue.trim()&&!file){setNotice("Please write your assignment response or attach a file before submitting.");return;}
    setBusy(true);setNotice(""); let filePath=null;
    if(file){
      if(file.size>10*1024*1024){setBusy(false);setNotice("Assignment files must be 10 MB or smaller.");return;}
      const safeName=file.name.replace(/[^a-zA-Z0-9._-]/g,"_");
      filePath=session.user.id+"/"+id+"/"+Date.now()+"-"+safeName;
      const {error:uploadError}=await supabase.storage.from("assignment-submissions").upload(filePath,file,{upsert:false});
      if(uploadError){setBusy(false);setNotice("File upload failed: "+uploadError.message);return;}
    }
    const {error}=await supabase.rpc("submit_programme_assignment",{p_assignment_id:id,p_submission_text:textValue,p_file_path:filePath}); setBusy(false);
    if(error){setNotice("Submission could not be saved: "+error.message);return;}
    setAssignmentFiles(v=>({...v,[id]:null})); setNotice("Assignment submitted successfully. It will be reviewed by the programme administrator."); await load();
  }

  async function openExam(programmeId){
    const {data,error}=await supabase.from("programme_exams").select("id,title,instructions,pass_mark,published,translations").eq("programme_id",programmeId).eq("published",true).maybeSingle();
    if(error||!data){setNotice(error?.message||"The general examination is not yet available.");return;}
    setExam(data);setExamResult(null);setAnswers({});
    const {data:q,error:qError}=await supabase.rpc("get_programme_exam_questions_localized",{p_exam_id:data.id}); if(qError){setNotice(qError.message);return;} setQuestions(q||[]);
  }
  async function submitExam(){
    if(!exam||questions.some(q=>answers[q.question_id]===undefined)){setNotice("Please answer every examination question.");return;}
    setBusy(true);setNotice("");const {data,error}=await supabase.rpc("submit_programme_exam_attempt",{p_exam_id:exam.id,p_answers:answers});setBusy(false);
    if(error){setNotice(error.message);return;}setExamResult(data);setQuestions([]);setNotice(data.passed?"Congratulations! You passed and your single programme certificate has been issued.":"You did not reach the pass mark. Review your lessons and try again.");await load();
  }
  async function saveProgrammeCertificateImage(programmeId){
    const original=document.getElementById("programme-certificate-"+programmeId);
    if(!original)return;
    setNotice("Preparing a high-resolution certificate image...");
    let exportNode=null;
    try{
      if(document.fonts?.ready) await document.fonts.ready;
      // Render a full-size A4-landscape export copy so phone-screen scaling cannot
      // crop the signatures or reduce the saved image resolution.
      exportNode=original.cloneNode(true);
      exportNode.removeAttribute("id");
      exportNode.classList.add("certificate-export-render");
      Object.assign(exportNode.style,{
        position:"fixed",left:"0",top:"0",zIndex:"2147483000",
        width:"1120px",height:"792px",maxWidth:"none",minHeight:"0",
        aspectRatio:"auto",margin:"0",padding:"13px",overflow:"hidden",
        transform:"none",boxShadow:"none"
      });
      const inner=exportNode.querySelector(".certificate-inner");
      if(inner) Object.assign(inner.style,{
        width:"100%",height:"100%",minHeight:"0",boxSizing:"border-box",
        padding:"25px 6% 18px",justifyContent:"space-evenly",overflow:"hidden"
      });
      const compact=(selector,styles)=>{
        exportNode.querySelectorAll(selector).forEach(node=>Object.assign(node.style,styles));
      };
      compact(".certificate-brandline",{margin:"2px 0 5px",fontSize:"10px"});
      compact(".certificate-emblem",{width:"48px",height:"48px",margin:"2px auto 4px"});
      compact(".certificate-title",{fontSize:"38px",margin:"4px 0"});
      compact(".certificate-rule",{margin:"6px auto 7px"});
      compact(".certificate-presented",{margin:"3px 0",fontSize:"15px"});
      compact(".certificate-recipient",{fontSize:"34px",margin:"3px 0 5px",paddingBottom:"4px"});
      compact(".certificate-completion-text",{fontSize:"12px",margin:"3px auto 2px"});
      compact(".certificate-course",{fontSize:"26px",margin:"3px auto"});
      compact(".certificate-description",{fontSize:"11px",margin:"4px auto",lineHeight:"1.35"});
      compact(".certificate-signatures",{width:"82%",gap:"65px",margin:"12px auto 10px"});
      compact(".certificate-signature-space",{height:"28px",marginBottom:"5px"});
      compact(".certificate-signature-block strong",{fontSize:"15px"});
      compact(".certificate-signature-block span",{fontSize:"8px",marginTop:"3px"});
      compact(".certificate-bottomline",{fontSize:"8px",paddingTop:"6px"});
      compact(".certificate-seal",{width:"68px",height:"68px",right:"40px",bottom:"42px"});
      document.body.appendChild(exportNode);
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      const dataUrl=await toPng(exportNode,{
        cacheBust:true,pixelRatio:3,width:1120,height:792,
        backgroundColor:"#ffffff",
        style:{transform:"none",margin:"0",boxShadow:"none"}
      });
      if(!dataUrl||dataUrl.length<20000) throw new Error("The certificate image appears incomplete. Please try again.");
      const response=await fetch(dataUrl);
      const blob=await response.blob();
      if(blob.type!=="image/png"||blob.size<15000) throw new Error("The certificate image could not be created at full quality.");
      const file=new File([blob],"CALS-Programme-Certificate.png",{type:"image/png"});
      if(navigator.canShare?.({files:[file]})&&navigator.share){
        await navigator.share({files:[file],title:"CALS Programme Certificate",text:"High-resolution CALS Global Online Academy certificate"});
        setNotice("High-resolution certificate prepared. Choose Save to device or Gallery in the sharing options.");
      }else{
        const link=document.createElement("a");link.href=dataUrl;link.download="CALS-Programme-Certificate.png";document.body.appendChild(link);link.click();link.remove();
        setNotice("High-resolution certificate downloaded as a PNG. Check your Downloads folder.");
      }
    }catch(error){
      if(error?.name==="AbortError"){setNotice("Image sharing was cancelled. You can try again.");return;}
      console.error("Certificate image export failed:",error);
      setNotice("Could not create the certificate image. Please try again or use the PDF option.");
    }finally{
      if(exportNode?.parentNode) exportNode.parentNode.removeChild(exportNode);
    }
  }
  function printProgrammeCertificate(programmeId){
    const element=document.getElementById("programme-certificate-"+programmeId);
    if(!element)return;
    const originalId=element.id; element.id="cals-certificate"; window.print();
    window.setTimeout(()=>{element.id=originalId;},1200);
  }
  if(!session)return <p className="muted">{t("Sign in to view your programme progress.")}</p>;
  return <section className="programme-panel"><h2>{t("My Department Programmes")}</h2>{notice&&<p className="message">{notice}</p>}
    {!rows.length?<p className="muted">{t("You have not enrolled in a department programme yet.")}</p>:rows.map(row=>{const p=row.academic_programmes;const courseList=p?.programme_courses||[];const pAssignments=assignments.filter(a=>a.programme_id===row.programme_id);const cert=certificates[row.programme_id];
      return <article className="programme-card" key={row.id}><span className="badge level">{p?.level}</span><h3>{p?.translations?.[language]?.title || p?.title}</h3><p>Status: <b>{row.status}</b> · Payment: {row.payment_status}</p>
        <div className="programme-progress">{(()=>{const status=progress[row.programme_id]||{};const lessonTotal=Number(status.lesson_total||0);const lessonDone=Number(status.lessons_completed||0);const assignmentTotal=Number(status.assignments_required||0);const assignmentDone=Number(status.assignments_accepted||0);const percentage=lessonTotal?Math.round(lessonDone/lessonTotal*100):0;const ready=lessonTotal>0&&lessonDone>=lessonTotal&&assignmentDone>=assignmentTotal;return <><p><b>Learning progress:</b> {lessonDone} / {lessonTotal} lessons completed ({percentage}%)</p><progress className="programme-progress-bar" max="100" value={percentage}>{percentage}%</progress><p><b>Assignments:</b> {assignmentDone} / {assignmentTotal} approved</p><p className={ready?"readiness-ready":"readiness-pending"}><b>{ready?"Ready for final examination":"Completion requirements"}</b> — {ready?"All lessons and required assignments have been completed and approved.":`${Math.max(0,lessonTotal-lessonDone)} lessons and ${Math.max(0,assignmentTotal-assignmentDone)} assignment approvals remaining.`}</p></>})()}{progress[row.programme_id]?.latest_exam_score!=null&&<p><b>Latest examination:</b> {progress[row.programme_id].latest_exam_score}% · {progress[row.programme_id].latest_exam_passed?"Passed":"Not passed"}</p>}</div>
        <h4>{t("Courses and lessons")}</h4>{courseList.map(c=><div className="programme-course-row" key={c.course_id}><span>{c.courses?.translations?.[language]?.title || c.courses?.title}</span><button className="text-button" onClick={()=>openLearning({id:c.course_id,title:c.courses?.title,translations:c.courses?.translations})}>{t("Open lessons")}</button></div>)}
        <h4>{t("Shared programme assignments")}</h4>{pAssignments.map(a=>{const sub=submissions.find(s=>s.assignment_id===a.id);return <div className="assignment-card" key={a.id}><b>{a.position}. {a.translations?.[language]?.title || a.title}</b><p>{a.translations?.[language]?.instructions || a.instructions}</p><p>Status: <b className={"submission-status "+(sub?.status||"not-submitted")}>{sub?.status==="accepted"?"Approved":sub?.status==="submitted"?"Awaiting review":sub?.status==="rejected"?"Changes requested": "Not submitted"}</b>{sub?.submitted_at?" · Submitted "+new Date(sub.submitted_at).toLocaleDateString():""}</p>{sub?.feedback&&<p className="submission-feedback"><b>Administrator feedback:</b> {sub.feedback}</p>}
          {sub?.status!=="accepted"&&<><textarea value={drafts[a.id]||""} onChange={e=>setDrafts(v=>({...v,[a.id]:e.target.value}))} placeholder={language==="fr"?"Rédigez votre réponse au devoir...":language==="es"?"Escribe tu respuesta a la tarea...":language==="pt"?"Escreva a sua resposta à tarefa...":"Write your assignment response..."} rows="4"/><label className="file-upload-label">Attach your assignment document (optional)<input type="file" accept=".pdf,.doc,.docx,.ppt,.pptx,.jpg,.jpeg,.png" onChange={e=>setAssignmentFiles(v=>({...v,[a.id]:e.target.files?.[0]||null}))}/></label>{assignmentFiles[a.id]&&<small>Selected: {assignmentFiles[a.id].name}</small>}<button disabled={busy} onClick={()=>submitAssignment(a.id)}>{sub?"Resubmit assignment":"Submit assignment"}</button></>}</div>;})}
        <h4>One general examination · {p?.pass_mark||70}% pass mark</h4><p className="muted">The final examination becomes available after every lesson is completed and all required assignments are approved.</p><button disabled={busy||row.status!=="active"||Number(progress[row.programme_id]?.lessons_completed||0)<Number(progress[row.programme_id]?.lesson_total||0)||Number(progress[row.programme_id]?.assignments_accepted||0)<Number(progress[row.programme_id]?.assignments_required||0)} onClick={()=>openExam(row.programme_id)}>{t("Open programme examination")}</button><button className="secondary" onClick={load}>{t("Refresh programme status")}</button>
        {cert&&<><article id={"programme-certificate-"+row.programme_id} className={"cals-certificate printable-certificate certificate-level-"+String(p?.level||"beginner").toLowerCase().replace(/\s+/g,"-")}>
          <div className="certificate-inner">
            <div className="certificate-header">
              <img className="certificate-official-logo" src={getCagOfficialLogoUrl()} alt="Official Counselor Awah Group logo" onError={e=>{e.currentTarget.style.display="none";}}/>
              <div className="certificate-header-title">
                <div className="certificate-brandline">COUNSELOR AWAH GROUP</div>
                <h2>CALS GLOBAL</h2>
                <h3>ONLINE ACADEMY</h3>
                <p>Impacting Lives is the Mandate</p>
              </div>
              <div className="certificate-header-seal" aria-label="CALS Global award seal">CALS<br/><small>GLOBAL</small></div>
            </div>
            <h2 className="certificate-title">{t("CERTIFICATE OF COURSE COMPLETION")}</h2>
            <div className="certificate-rule"><i /></div>
            <p className="certificate-presented">{t("This is to certify that")}</p>
            <h1 className="certificate-recipient">{studentName}</h1>
            <p className="certificate-completion-text">{t("HAS SUCCESSFULLY COMPLETED A TRAINING COURSE IN")}</p>
            <h2 className="certificate-course">{(()=>{const title=(row.academic_programmes?.title||"Leadership and Management").replace(/\s*(?:[—–-]\s*)?(?:Beginner|Intermediate|Master Class)(?:\s+(?:Programme|Program|Level))?$/i,"").replace(/&amp;|&/g,"and");return p?.level==="Master Class"?"MASTER IN "+title.toUpperCase():title;})()}</h2>
            <p className="certificate-description">{t("Having fulfilled the required learning activities, assignments and final examination under the CALS Global Online Academy.")}</p>
            <div className="certificate-signatures">
              <div className="certificate-signature-block"><div className="certificate-signature-space"></div><strong>Awah Clinton Akwa</strong><span>FOUNDER &amp; VISIONARY LEADER</span></div>
              <div className="certificate-signature-block"><div className="certificate-signature-space"></div><strong>Mickaella Bilibi</strong><span>{t("THE ACADEMY DIRECTOR")}</span></div>
            </div>
            <div className="certificate-seal" aria-label="CALS Global verified certificate seal">CALS<br/><small>VERIFIED</small></div>
            <div className="certificate-bottomline"><span>{t("DATE OF ISSUE:")} <strong>{new Date(cert.issued_at).toLocaleDateString()}</strong></span><span>{t("VERIFICATION CODE:")} <strong>{cert.certificate_code}</strong></span><span>LEARN. EARN. IMPACT.</span></div>
          </div>
        </article><div className="certificate-actions"><button className="cta certificate-print-button" type="button" onClick={()=>saveProgrammeCertificateImage(row.programme_id)}>{t("Download Certificate Image / Save to Gallery")}</button><button className="secondary certificate-print-button" type="button" onClick={()=>printProgrammeCertificate(row.programme_id)}>{t("Save Programme Certificate as PDF")}</button></div></>}
      </article>;
    })}
    {exam&&<article className="programme-card"><h3>{exam.translations?.[language]?.title || exam.title}</h3><p>{exam.translations?.[language]?.instructions || exam.instructions}</p>{questions.map((q,i)=><div className="exam-question" key={q.question_id}><b>{i+1}. {q.translations?.[language]?.question || q.question}</b>{(Array.isArray(q.translations?.[language]?.options)?q.translations[language].options:(Array.isArray(q.options)?q.options:[])).map((option,index)=><label key={index}><input type="radio" name={q.question_id} checked={Number(answers[q.question_id])===index} onChange={()=>setAnswers(v=>({...v,[q.question_id]:index}))}/>{String.fromCharCode(65+index)}. {option}</label>)}</div>)}
      {questions.length>0&&<button disabled={busy} onClick={submitExam}>{t("Submit general examination")}</button>}<button className="secondary" onClick={()=>{setExam(null);setQuestions([]);}}>{t("Close examination")}</button></article>}
    {examResult&&<div className="notice"><b>{examResult.passed?"Passed":"Not passed"}</b> · Score: {examResult.score}% · Required: {examResult.pass_mark}% {examResult.certificate_code&&<p>Programme certificate code: <b>{examResult.certificate_code}</b></p>}</div>}
  </section>;
}

function Arm({ arm, go, language="en" }) {
  const Icon = arm.icon;
  const t = (text) => translations[language]?.[text] || text;
  return <article className="arm" onClick={() => go(arm.id)} role="button" tabIndex="0"
    onKeyDown={(event) => { if (event.key === "Enter") go(arm.id); }}>
    <Icon /><label>{arm.id} · {t(arm.tag)}</label><h3>{t(arm.name)}</h3>
    <p>{t(arm.desc)}</p><b>{t(arm.slogan)}</b><p className="explore">{t("Explore")} <ChevronRight size={17} /></p>
  </article>;
}

createRoot(document.getElementById("root")).render(<App />);