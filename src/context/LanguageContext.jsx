'use client';

import { createContext, useContext, useEffect, useState } from 'react';

const LanguageContext = createContext(null);

const UI_COPY = {
  en: {
    nav: {
      brandSubtitle: 'Youth Association',
      initiatives: 'Initiatives',
      communities: 'Communities',
      events: 'Events',
      about: 'About Us',
      login: 'Login',
      memberLogin: 'Member Login',
      presidentPortal: 'President Portal',
      secretaryPortal: 'Secretary Portal',
      treasurerPortal: 'Treasurer Portal',
      memberPortal: 'Member Portal',
      logout: 'Logout',
      joinFree: 'Join for Free',
    },
    home: {
      heroLine1: 'Empowering Youth,',
      heroLine2: 'Shaping Tomorrow.',
      heroSubtitle:
        'Join a community of passionate young people committed to leadership, personal growth, meaningful connections, and creating positive change.',
      joinFree: 'Join for Free',
      exploreCommunities: 'Explore Communities',
      pillarsBadge: 'What We Do',
      pillarsTitle: 'Four Pillars of Purpose & Growth',
      pillarsSubtitle:
        'Every program in our association is built to help young people grow personally, professionally, and civically.',
      calendarBadge: 'Calendar',
      eventsTitle: 'Upcoming Events & Drives',
      viewAllEvents: 'View All Events',
      storiesBadge: 'Member Stories',
      storiesTitle: 'Built by Youth, Led with Integrity',
      storiesSubtitle:
        'Our elected executive committee and project leads volunteer their time to keep every initiative transparent, impactful, and welcoming.',
      ctaTitle: 'Ready to be part of something meaningful?',
      ctaSubtitle:
        'Membership is open to young people aged 18–30. Join our next meetup, volunteer on a project, or start a local chapter initiative.',
      becomeMember: 'Become a Member',
      learnMore: 'Learn More About Us',
    },
    about: {
      badge: 'Since 2014',
      title: 'About Youth Association',
      subtitle:
        'Founded in 2014, we are a non-profit youth-led association dedicated to nurturing character, leadership, and civic responsibility among young people.',
      visionTitle: 'Our Vision',
      visionBody:
        'A generation of confident, compassionate young leaders driving positive change in their neighborhoods, workplaces, and society.',
      missionTitle: 'Our Mission',
      missionBody:
        'To provide mentorship, skill-building workshops, sports fellowship, and grassroots service opportunities in an inclusive community.',
      valuesTitle: 'Core Values',
      valuesBody:
        'Integrity in action, service before self, lifelong learning, and mutual respect across every background.',
      committeeTitle: 'Executive Committee',
      committeeSubtitle:
        'Elected annually by YA members to steer our programs and governance.',
      joinTeam: 'Join the Team',
    },
    events: {
      badge: 'Events & Initiatives',
      title: 'Get Involved & Show Up',
      subtitle:
        'Browse upcoming leadership summits, sports tournaments, and community service drives. Reserve your spot in one click.',
      categories: {
        All: 'All',
        Leadership: 'Leadership',
        Service: 'Service',
        Sports: 'Sports',
        Community: 'Community',
      },
      completed: 'Event Completed',
      rsvped: 'RSVP Confirmed',
      reserve: 'Reserve Your Spot',
      viewDetails: 'View event details',
    },
    join: {
      badge: 'Free Membership',
      title: 'Join Youth Association',
      subtitle:
        'Open to young people aged 18–30. Fill in your details below to become part of our next onboarding cohort.',
      fullName: 'Full Name *',
      fullNamePlaceholder: 'e.g. Kavinda Perera',
      age: 'Age *',
      email: 'Email Address *',
      phone: 'Phone / WhatsApp *',
      interest: 'Primary Area of Interest',
      whyJoin: "Why would you like to join? (Optional)",
      whyJoinPlaceholder:
        "Share your skills, goals, or how you'd like to contribute...",
      submit: 'Submit Membership Application',
      sending: 'Sending Welcome Email...',
      successTitle: 'Welcome to YA',
      successBodyPrefix: "We've received your membership application for",
      successBodyMid: 'Our membership coordinator will reach out via',
      successBodySuffix: 'within 48 hours.',
      emailSentNote: 'A welcome notice email has been sent to',
      emailNotConfiguredNote:
        'Application saved! Add your EmailJS keys in .env to automatically send live welcome emails to applicants.',
      emailErrorNote:
        'Your application was submitted, though the welcome email could not be delivered right now.',
      submitAnother: 'Submit Another Application',
    },
    login: {
      title: 'Member Portal Login',
      subtitle: 'Sign in to your YA account',
      roleLabel: 'Sign in as',
      rolePresident: 'President',
      roleSecretary: 'Secretary',
      roleTreasurer: 'Treasurer',
      roleMember: 'Member',
      email: 'Email Address',
      password: 'Password',
      signIn: 'Sign In',
      quickPresident: 'Demo: Sign in as President',
      quickSecretary: 'Demo: Sign in as General Secretary',
      quickTreasurer: 'Demo: Sign in as Treasurer',
      quickMember: 'Demo: Sign in as Member',
      notMember: 'Not a member yet?',
      joinFree: 'Join for free',
      demoStatus: 'Signed in as Member:',
    },
    treasurer: {
      badge: 'Treasurer Portal',
      welcome: 'Financial Overview',
      subtitle:
        'Manage Youth Association funds, member dues, project budgets, and financial reports.',
      tabs: {
        overview: 'Overview',
        transactions: 'Transactions',
        dues: 'Member Dues',
        budgets: 'Budgets & Approvals',
        reports: 'Reports',
      },
      kpis: {
        balance: 'Total Fund Balance',
        income: 'Total Income',
        expenses: 'Total Expenses',
        pending: 'Pending Approvals',
      },
      recentTx: 'Recent Transactions',
      viewAll: 'View All',
      addTx: 'Record Transaction',
      txForm: {
        title: 'Description',
        titlePlaceholder: 'e.g. Monthly Member Dues / Event Catering',
        category: 'Category',
        type: 'Type',
        income: 'Income',
        expense: 'Expense',
        amount: 'Amount (LKR)',
        save: 'Save Entry',
        cancel: 'Cancel',
      },
      filters: {
        all: 'All',
        income: 'Income',
        expense: 'Expenses',
      },
      duesTitle: 'Monthly Member Subscriptions',
      duesSubtitle: 'Track monthly LKR 1,000 member contributions and mark payments.',
      paid: 'Paid',
      pendingStatus: 'Pending',
      markPaid: 'Mark Paid',
      markPending: 'Undo',
      budgetsTitle: 'Project Budget Allocations',
      allocated: 'Allocated',
      spent: 'Spent',
      approvalsTitle: 'Pending Expense Approvals',
      approve: 'Approve',
      decline: 'Decline',
      approved: 'Approved',
      declined: 'Declined',
      reportsTitle: 'Financial Summary & Export',
      reportsSubtitle:
        'Download the full association ledger as CSV or print a committee-ready summary.',
      exportCsv: 'Download CSV Ledger',
      netSurplus: 'Net Surplus',
      collectionRate: 'Dues Collection Rate',
    },
    president: {
      badge: 'President Portal',
      welcome: 'Executive Dashboard',
      subtitle:
        'Oversee membership approvals, association initiatives, executive proposals, and announcements.',
      tabs: {
        overview: 'Overview',
        members: 'Member Approvals',
        events: 'Events Oversight',
        announcements: 'Proposals & Notices',
      },
      kpis: {
        activeMembers: 'Active Members',
        pendingApps: 'Pending Applications',
        upcomingEvents: 'Upcoming Events',
        openProposals: 'Pending Proposals',
      },
      recentApps: 'Pending Membership Applications',
      viewAll: 'View All',
      publishNotice: 'Publish Announcement',
      noticeForm: {
        title: 'Announcement Title',
        titlePlaceholder: 'e.g. General Meeting Notice — December',
        body: 'Message to Members',
        bodyPlaceholder: 'Write an official update for Youth Association members...',
        save: 'Publish Notice',
        cancel: 'Cancel',
      },
      appsTitle: 'Membership Applications',
      appsSubtitle: 'Review and approve new youth membership requests.',
      approve: 'Approve',
      decline: 'Decline',
      approved: 'Approved',
      declined: 'Declined',
      pendingStatus: 'Pending',
      eventsTitle: 'Association Events & Initiatives',
      addEvent: 'Add Event',
      eventForm: {
        title: 'Event Title',
        titlePlaceholder: 'e.g. Community Coding Workshop',
        category: 'Category',
        date: 'Date',
        location: 'Location',
        locationPlaceholder: 'YA Community Center',
        save: 'Create Event',
      },
      proposalsTitle: 'Executive Committee Proposals',
      noticesTitle: 'Published Announcements',
      endorse: 'Approve Resolution',
      hold: 'Hold',
    },
    secretary: {
      badge: 'General Secretary Portal',
      welcome: 'Secretariat & Records',
      subtitle:
        'Coordinate committee meetings, file minutes, manage the member directory, and issue official circulars.',
      tabs: {
        overview: 'Overview',
        meetings: 'Meetings & Minutes',
        directory: 'Member Directory',
        notices: 'Circulars & Letters',
      },
      kpis: {
        directoryCount: 'Directory Members',
        upcomingMeetings: 'Scheduled Meetings',
        minutesFiled: 'Minutes Filed',
        circularsSent: 'Circulars Sent',
      },
      scheduleMeeting: 'Schedule Meeting',
      meetingForm: {
        title: 'Meeting Title',
        titlePlaceholder: 'e.g. January Committee Planning',
        date: 'Date',
        time: 'Time',
        venue: 'Venue / Link',
        venuePlaceholder: 'YA Boardroom / Zoom',
        agenda: 'Agenda Summary',
        agendaPlaceholder: 'Key topics to cover...',
        save: 'Save Meeting',
        cancel: 'Cancel',
      },
      upcomingMeetingsTitle: 'Committee Meetings & Minutes',
      minutesFiledBadge: 'Minutes Filed',
      scheduledBadge: 'Scheduled',
      markMinutesFiled: 'Mark Minutes Filed',
      directoryTitle: 'Official Member Directory',
      searchPlaceholder: 'Search by name, role, or email...',
      circularsTitle: 'Official Circulars & Correspondence',
      draftCircular: 'New Circular',
      circularForm: {
        recipient: 'Recipient',
        recipientPlaceholder: 'e.g. All Active Members',
        subject: 'Subject',
        subjectPlaceholder: 'e.g. Notice of Annual General Meeting',
        save: 'Dispatch Circular',
      },
      dispatched: 'Dispatched',
      draft: 'Draft',
      dispatchNow: 'Dispatch Now',
    },
    member: {
      badge: 'Member Portal',
      welcome: 'Welcome back',
      subtitle:
        'View your digital membership card, RSVP for upcoming events, and check your subscription status.',
      tabs: {
        overview: 'Overview',
        events: 'My Events & RSVPs',
        dues: 'Profile & Dues',
      },
      kpis: {
        memberId: 'Member ID',
        rsvps: 'Upcoming RSVPs',
        duesStatus: 'Nov 2026 Dues',
        hours: 'Volunteer Hours',
      },
      paidBadge: 'Paid',
      announcementsTitle: 'Latest Association Announcements',
      eventsTitle: 'Upcoming Association Events',
      duesHistoryTitle: 'Monthly Subscription History',
      profileTitle: 'My Member Profile',
      nameLabel: 'Full Name',
      emailLabel: 'Email Address',
      phoneLabel: 'Phone / WhatsApp',
      saveProfile: 'Update Profile',
      profileSaved: 'Profile details updated!',
    },
    footer: {
      associationTitle: 'Association',
      aboutLink: 'About Us & Leadership',
      eventsLink: 'Events & Projects',
      joinLink: 'Become a Member',
      portalLink: 'Member Portal',
      focusTitle: 'Core Focus',
      focusItems: [
        'Leadership & Mentorship',
        'Community Service',
        'Sports & Wellness',
        'Youth Networking',
      ],
      rights: 'All rights reserved.',
      est: 'Est. 2014 · Built for Youth & Community',
    },
  },
  si: {
    nav: {
      brandSubtitle: 'තරුණ සංගමය',
      initiatives: 'වැඩසටහන්',
      communities: 'ප්‍රජාවන්',
      events: 'ඉසව්',
      about: 'අප ගැන',
      login: 'පිවිසෙන්න',
      memberLogin: 'සාමාජික පිවිසුම',
      presidentPortal: 'සභාපති ද්වාරය',
      secretaryPortal: 'ලේකම් ද්වාරය',
      treasurerPortal: 'භාණ්ඩාගාරික ද්වාරය',
      memberPortal: 'සාමාජික ද්වාරය',
      logout: 'පිටවන්න',
      joinFree: 'නොමිලේ එක්වන්න',
    },
    home: {
      heroLine1: 'තරුණ ශක්තිය බලගන්වමු,',
      heroLine2: 'හෙට දවස ගොඩනගමු.',
      heroSubtitle:
        'නායකත්වය, පෞරුෂ වර්ධනය, අර්ථවත් සබඳතා සහ සමාජයට යහපත් වෙනසක් ඇති කිරීමට කැපවූ උද්යෝගිමත් තරුණ ප්‍රජාවක් සමඟ එක්වන්න.',
      joinFree: 'නොමිලේ එක්වන්න',
      exploreCommunities: 'ප්‍රජාවන් ගවේෂණය කරන්න',
      pillarsBadge: 'අපගේ කාර්යභාරය',
      pillarsTitle: 'අරමුණු සහ වර්ධනයේ ප්‍රධාන කුළුණු හතර',
      pillarsSubtitle:
        'තරුණ තරුණියන්ට පෞද්ගලිකව, වෘත්තීයමය වශයෙන් සහ සමාජයීය වශයෙන් දියුණු වීමට අපගේ සෑම වැඩසටහනක්ම නිර්මාණය කර ඇත.',
      calendarBadge: 'දින දර්ශනය',
      eventsTitle: 'ඉදිරි ඉසව් සහ ප්‍රජා සත්කාර',
      viewAllEvents: 'සියලුම ඉසව් බලන්න',
      storiesBadge: 'සාමාජික අදහස්',
      storiesTitle: 'තරුණයින් විසින් ගොඩනැගූ, අවංක නායකත්වයක්',
      storiesSubtitle:
        'සෑම වැඩසටහනක්ම විනිවිදභාවයෙන්, බලපෑමකින් සහ සුහදශීලීව පවත්වාගෙන යාමට අපගේ විධායක කමිටුව ස්වේච්ඡාවෙන් කැපවී සිටී.',
      ctaTitle: 'අර්ථවත් ගමනක කොටස්කරුවෙකු වීමට සූදානම්ද?',
      ctaSubtitle:
        'වයස අවුරුදු 18–30 අතර තරුණ තරුණියන් සඳහා සාමාජිකත්වය විවෘතයි. අපගේ මීළඟ හමුවට එක්වන්න, ව්‍යාපෘතියකට දායක වන්න.',
      becomeMember: 'සාමාජිකයෙකු වන්න',
      learnMore: 'අප ගැන වැඩිදුර දැනගන්න',
    },
    about: {
      badge: '2014 සිට',
      title: 'තරුණ සංගමය පිළිබඳව',
      subtitle:
        '2014 වසරේදී ආරම්භ කරන ලද අප සංගමය, තරුණ තරුණියන් තුළ චරිතවත් බව, නායකත්වය සහ සමාජ වගකීම පෝෂණය කිරීමට කැපවූ ලාභ නොලබන තරුණ සංවිධානයකි.',
      visionTitle: 'අපගේ දැක්ම',
      visionBody:
        'තම ප්‍රජාව, රැකියා ස්ථාන සහ සමාජය තුළ යහපත් වෙනසක් ඇති කරන ආත්මවිශ්වාසයෙන් යුත්, කාරුණික තරුණ නායක පරපුරක් බිහි කිරීම.',
      missionTitle: 'අපගේ මෙහෙවර',
      missionBody:
        'සැමට විවෘත සුහද ප්‍රජාවක් තුළ මගපෙන්වීම, කුසලතා සංවර්ධන වැඩමුළු, ක්‍රීඩා සහයෝගීතාවය සහ ප්‍රජා සේවා අවස්ථා ලබා දීම.',
      valuesTitle: 'මූලික හරයන්',
      valuesBody:
        'ක්‍රියාවෙන් අවංකභාවය, ආත්මාර්ථයට වඩා සේවය, ජීවිත කාලය පුරා ඉගෙනීම සහ සියලු දෙනාට ගරු කිරීම.',
      committeeTitle: 'විධායක කමිටුව',
      committeeSubtitle:
        'අපගේ වැඩසටහන් සහ පාලනය මෙහෙයවීම සඳහා වාර්ෂිකව සාමාජිකයින් විසින් තෝරා පත් කර ගන්නා ලද කණ්ඩායම.',
      joinTeam: 'කණ්ඩායමට එක්වන්න',
    },
    events: {
      badge: 'ඉසව් සහ වැඩසටහන්',
      title: 'සහභාගී වී දායක වන්න',
      subtitle:
        'ඉදිරි නායකත්ව සමුළු, ක්‍රීඩා තරඟාවලි සහ ප්‍රජා සත්කාර වැඩසටහන් ගවේෂණය කර එක් ක්ලික් කිරීමකින් ඔබේ ආසනය වෙන් කරවා ගන්න.',
      categories: {
        All: 'සියල්ල',
        Leadership: 'නායකත්වය',
        Service: 'ප්‍රජා සේවය',
        Sports: 'ක්‍රීඩා',
        Community: 'ප්‍රජාව',
      },
      completed: 'ඉසව්ව අවසන්',
      rsvped: 'ආසනය වෙන් කළා',
      reserve: 'ඔබේ ආසනය වෙන් කරන්න',
      viewDetails: 'ඉසව් විස්තර බලන්න',
    },
    join: {
      badge: 'නොමිලේ සාමාජිකත්වය',
      title: 'තරුණ සංගමයට එක්වන්න',
      subtitle:
        'වයස අවුරුදු 18–30 අතර තරුණ තරුණියන් සඳහා විවෘතයි. අපගේ මීළඟ සාමාජික කණ්ඩායමට එක්වීමට පහත තොරතුරු පුරවන්න.',
      fullName: 'සම්පූර්ණ නම *',
      fullNamePlaceholder: 'උදා: කවිඳු පෙරේරා',
      age: 'වයස *',
      email: 'විද්‍යුත් තැපැල් ලිපිනය *',
      phone: 'දුරකථන / WhatsApp අංකය *',
      interest: 'වඩාත් කැමති අංශය',
      whyJoin: 'එක්වීමට කැමති ඇයි? (අත්‍යවශ්‍ය නොවේ)',
      whyJoinPlaceholder:
        'ඔබගේ කුසලතා, අරමුණු හෝ දායක වීමට කැමති ආකාරය බෙදාගන්න...',
      submit: 'සාමාජික අයදුම්පත යොමු කරන්න',
      sending: 'පිළිගැනීමේ විද්‍යුත් තැපෑල යවමින්...',
      successTitle: 'සාදරයෙන් පිළිගනිමු',
      successBodyPrefix: 'ඔබගේ සාමාජික අයදුම්පත අප වෙත ලැබුණා:',
      successBodyMid: 'අපගේ සාමාජික සම්බන්ධීකාරකවරයා පැය 48ක් ඇතුළත',
      successBodySuffix: 'හරහා ඔබව සම්බන්ධ කරගනු ඇත.',
      emailSentNote: 'පිළිගැනීමේ විද්‍යුත් තැපෑල (Welcome Notice) සාර්ථකව යවන ලදී:',
      emailNotConfiguredNote:
        'අයදුම්පත සුරැකුණි! ස්වයංක්‍රීයව welcome email යැවීමට .env ගොනුවේ EmailJS keys ඇතුළත් කරන්න.',
      emailErrorNote:
        'අයදුම්පත යොමු වූ නමුත් දැනට welcome email එක යැවීමට නොහැකි විය.',
      submitAnother: 'තවත් අයදුම්පතක් යොමු කරන්න',
    },
    login: {
      title: 'සාමාජික පිවිසුම',
      subtitle: 'ඔබගේ YA ගිණුමට පිවිසෙන්න',
      roleLabel: 'පිවිසෙන භූමිකාව',
      rolePresident: 'සභාපති',
      roleSecretary: 'ප්‍රධාන ලේකම්',
      roleTreasurer: 'භාණ්ඩාගාරික',
      roleMember: 'සාමාජික',
      email: 'විද්‍යුත් තැපැල් ලිපිනය',
      password: 'මුරපදය',
      signIn: 'පිවිසෙන්න',
      quickMember: 'සාමාජිකයෙකු ලෙස පිවිසන්න (Demo)',
      quickSecretary: 'ප්‍රධාන ලේකම් ලෙස පිවිසෙන්න (Demo)',
      quickPresident: 'සභාපති ලෙස පිවිසෙන්න (Demo)',
      quickTreasurer: 'භාණ්ඩාගාරික ලෙස පිවිසෙන්න (Demo)',
      notMember: 'තවමත් සාමාජිකයෙකු නොවේද?',
      joinFree: 'නොමිලේ එක්වන්න',
      demoStatus: 'සාමාජිකයෙකු ලෙස පිවිසුණි:',
    },
    treasurer: {
      badge: 'භාණ්ඩාගාරික ද්වාරය',
      welcome: 'මූල්‍ය සාරාංශය',
      subtitle:
        'තරුණ සංගමයේ අරමුදල්, සාමාජික ගාස්තු, ව්‍යාපෘති අයවැය සහ මූල්‍ය වාර්තා කළමනාකරණය කරන්න.',
      tabs: {
        overview: 'සාරාංශය',
        transactions: 'ගනුදෙනු',
        dues: 'සාමාජික ගාස්තු',
        budgets: 'අයවැය සහ අනුමැතීන්',
        reports: 'වාර්තා',
      },
      kpis: {
        balance: 'මුළු අරමුදල් ශේෂය',
        income: 'මුළු ආදායම',
        expenses: 'මුළු වියදම',
        pending: 'අනුමැතිය බලාපොරොත්තු',
      },
      recentTx: 'මෑත කාලීන ගනුදෙනු',
      viewAll: 'සියල්ල බලන්න',
      addTx: 'නව ගනුදෙනුවක් එක් කරන්න',
      txForm: {
        title: 'විස්තරය',
        titlePlaceholder: 'උදා: මාසික සාමාජික ගාස්තු / ඉසව් වියදම්',
        category: 'වර්ගය',
        type: 'ආකාරය',
        income: 'ආදායම',
        expense: 'වියදම',
        amount: 'මුදල (LKR)',
        save: 'සුරකින්න',
        cancel: 'අවලංගු කරන්න',
      },
      filters: {
        all: 'සියල්ල',
        income: 'ආදායම්',
        expense: 'වියදම්',
      },
      duesTitle: 'මාසික සාමාජික ගාස්තු',
      duesSubtitle: 'සාමාජිකයින්ගේ මාසික LKR 1,000 දායකත්වයන් පරීක්ෂා කර සටහන් කරන්න.',
      paid: 'ගෙවා ඇත',
      pendingStatus: 'ගෙවීමට ඇත',
      markPaid: 'ගෙවූ ලෙස සලකුණු කරන්න',
      markPending: 'ආපසු හරවන්න',
      budgetsTitle: 'ව්‍යාපෘති අයවැය වෙන්කිරීම්',
      allocated: 'වෙන් කළ මුදල',
      spent: 'වියදම් කළ මුදල',
      approvalsTitle: 'අනුමැතිය අවශ්‍ය වියදම් ඉල්ලීම්',
      approve: 'අනුමත කරන්න',
      decline: 'ප්‍රතික්ෂේප කරන්න',
      approved: 'අනුමතයි',
      declined: 'ප්‍රතික්ෂේපිතයි',
      reportsTitle: 'මූල්‍ය වාර්තා සහ බාගත කිරීම්',
      reportsSubtitle:
        'සංගමයේ සම්පූර්ණ ගනුදෙනු ලේඛනය CSV ලෙස බාගත කරන්න.',
      exportCsv: 'CSV වාර්තාව බාගත කරන්න',
      netSurplus: 'ශුද්ධ අතිරික්තය',
      collectionRate: 'ගාස්තු එකතු කිරීමේ ප්‍රතිශතය',
    },
    president: {
      badge: 'සභාපති ද්වාරය',
      welcome: 'විධායක පුවරුව',
      subtitle:
        'සාමාජික අයදුම්පත් අනුමත කිරීම්, සංගමයේ ඉසව්, විධායක යෝජනා සහ නිවේදන කළමනාකරණය කරන්න.',
      tabs: {
        overview: 'සාරාංශය',
        members: 'සාමාජික අනුමැතීන්',
        events: 'ඉසව් අධීක්ෂණය',
        announcements: 'යෝජනා සහ නිවේදන',
      },
      kpis: {
        activeMembers: 'සක්‍රීය සාමාජිකයින්',
        pendingApps: 'අනුමැතිය අවශ්‍ය අයදුම්පත්',
        upcomingEvents: 'ඉදිරි ඉසව්',
        openProposals: 'විවෘත යෝජනා',
      },
      recentApps: 'නව සාමාජික අයදුම්පත්',
      viewAll: 'සියල්ල බලන්න',
      publishNotice: 'නව නිවේදනයක් නිකුත් කරන්න',
      noticeForm: {
        title: 'නිවේදන මාතෘකාව',
        titlePlaceholder: 'උදා: මහා සභා රැස්වීම — දෙසැම්බර්',
        body: 'සාමාජිකයින් වෙත පණිවිඩය',
        bodyPlaceholder: 'තරුණ සංගමයේ සාමාජිකයින් සඳහා නිල නිවේදනය ලියන්න...',
        save: 'නිවේදනය පළ කරන්න',
        cancel: 'අවලංගු කරන්න',
      },
      appsTitle: 'සාමාජික අයදුම්පත්',
      appsSubtitle: 'නව තරුණ සාමාජික ඉල්ලීම් පරීක්ෂා කර අනුමත කරන්න.',
      approve: 'අනුමත කරන්න',
      decline: 'ප්‍රතික්ෂේප කරන්න',
      approved: 'අනුමතයි',
      declined: 'ප්‍රතික්ෂේපිතයි',
      pendingStatus: 'බලාපොරොත්තු වේ',
      eventsTitle: 'සංගමයේ ඉසව් සහ වැඩසටහන්',
      addEvent: 'නව ඉසව්වක් එක් කරන්න',
      eventForm: {
        title: 'ඉසව්වේ නම',
        titlePlaceholder: 'උදා: ප්‍රජා කේතකරණ වැඩමුළුව',
        category: 'වර්ගය',
        date: 'දිනය',
        location: 'ස්ථානය',
        locationPlaceholder: 'YA ප්‍රජා මධ්‍යස්ථානය',
        save: 'ඉසව්ව සාදන්න',
      },
      proposalsTitle: 'විධායක කමිටු යෝජනා',
      noticesTitle: 'පළ කළ නිවේදන',
      endorse: 'යෝජනාව අනුමත කරන්න',
      hold: 'තාවකාලිකව නවතන්න',
    },
    secretary: {
      badge: 'ප්‍රධාන ලේකම් ද්වාරය',
      welcome: 'ලේකම් කාර්යාලය සහ වාර්තා',
      subtitle:
        'කමිටු රැස්වීම් සංවිධානය, රැස්වීම් වාර්තා සටහන් කිරීම, සාමාජික නාමාවලිය සහ නිල ලිපි කළමනාකරණය කරන්න.',
      tabs: {
        overview: 'සාරාංශය',
        meetings: 'රැස්වීම් සහ වාර්තා',
        directory: 'සාමාජික නාමාවලිය',
        notices: 'නිල ලිපි සහ චක්‍රලේඛ',
      },
      kpis: {
        directoryCount: 'නාමාවලි සාමාජිකයින්',
        upcomingMeetings: 'නියමිත රැස්වීම්',
        minutesFiled: 'වාර්තා ගොනු කළ',
        circularsSent: 'යැවූ නිල ලිපි',
      },
      scheduleMeeting: 'නව රැස්වීමක් යොදන්න',
      meetingForm: {
        title: 'රැස්වීමේ නම',
        titlePlaceholder: 'උදා: ජනවාරි කමිටු සැලසුම් රැස්වීම',
        date: 'දිනය',
        time: 'වේලාව',
        venue: 'ස්ථානය / සබැඳිය',
        venuePlaceholder: 'YA රැස්වීම් ශාලාව / Zoom',
        agenda: 'න්‍යාය පත්‍ර සාරාංශය',
        agendaPlaceholder: 'සාකච්ඡා කිරීමට නියමිත ප්‍රධාන කරුණු...',
        save: 'රැස්වීම සුරකින්න',
        cancel: 'අවලංගු කරන්න',
      },
      upcomingMeetingsTitle: 'කමිටු රැස්වීම් සහ වාර්තා',
      minutesFiledBadge: 'වාර්තා ගොනු කළා',
      scheduledBadge: 'සැලසුම් කළ',
      markMinutesFiled: 'වාර්තා ගොනු කළ ලෙස සලකුණු කරන්න',
      directoryTitle: 'නිල සාමාජික නාමාවලිය',
      searchPlaceholder: 'නම, තනතුර හෝ විද්‍යුත් තැපෑලෙන් සොයන්න...',
      circularsTitle: 'නිල චක්‍රලේඛ සහ ලිපි හුවමාරුව',
      draftCircular: 'නව ලිපියක්',
      circularForm: {
        recipient: 'ලබන්නා',
        recipientPlaceholder: 'උදා: සියලුම සක්‍රීය සාමාජිකයින්',
        subject: 'මාතෘකාව',
        subjectPlaceholder: 'උදා: වාර්ෂික මහා සභා රැස්වීම පිළිබඳ දැන්වීම',
        save: 'ලිපිය යොමු කරන්න',
      },
      dispatched: 'යොමු කළා',
      draft: 'කෙටුම්පත',
      dispatchNow: 'දැන් යොමු කරන්න',
    },
    member: {
      badge: 'සාමාජික ද්වාරය',
      welcome: 'සාදරයෙන් පිළිගනිමු',
      subtitle:
        'ඔබගේ ඩිජිටල් සාමාජික කාඩ්පත, ඉදිරි ඉසව් ලියාපදිංචි කිරීම් සහ මාසික ගාස්තු තත්ත්වය පරීක්ෂා කරන්න.',
      tabs: {
        overview: 'සාරාංශය',
        events: 'මගේ ඉසව් සහ RSVP',
        dues: 'පැතිකඩ සහ ගාස්තු',
      },
      kpis: {
        memberId: 'සාමාජික අංකය',
        rsvps: 'වෙන් කළ ඉසව්',
        duesStatus: 'නොවැම්බර් ගාස්තු',
        hours: 'ස්වේච්ඡා පැය ගණන',
      },
      paidBadge: 'ගෙවා ඇත',
      announcementsTitle: 'සංගමයේ නවතම නිවේදන',
      eventsTitle: 'ඉදිරි සංගම් ඉසව්',
      duesHistoryTitle: 'මාසික සාමාජික ගාස්තු ඉතිහාසය',
      profileTitle: 'මගේ සාමාජික පැතිකඩ',
      nameLabel: 'සම්පූර්ණ නම',
      emailLabel: 'විද්‍යුත් තැපැල් ලිපිනය',
      phoneLabel: 'දුරකථන / WhatsApp',
      saveProfile: 'තොරතුරු යාවත්කාලීන කරන්න',
      profileSaved: 'පැතිකඩ තොරතුරු සාර්ථකව යාවත්කාලීන විය!',
    },
    footer: {
      associationTitle: 'සංගමය',
      aboutLink: 'අප ගැන සහ නායකත්වය',
      eventsLink: 'ඉසව් සහ ව්‍යාපෘති',
      joinLink: 'සාමාජිකයෙකු වන්න',
      portalLink: 'සාමාජික ද්වාරය',
      focusTitle: 'ප්‍රධාන අංශ',
      focusItems: [
        'නායකත්වය සහ මගපෙන්වීම',
        'ප්‍රජා සේවය',
        'ක්‍රීඩා සහ සුවතාවය',
        'තරුණ ජාලකරණය',
      ],
      rights: 'සියලුම හිමිකම් ඇවිරිණි.',
      est: 'ආරම්භය 2014 · තරුණ ප්‍රජාව වෙනුවෙන් නිර්මාණය කරන ලදී',
    },
  },
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('ya-language') === 'si' ? 'si' : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('ya-language', lang);
    } catch {
      // ignore storage errors
    }
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'si' : 'en'));

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t: UI_COPY[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}

