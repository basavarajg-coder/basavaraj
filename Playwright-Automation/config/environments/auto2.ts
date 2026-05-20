import { LoggingLevel } from '../../src/utils/network-logger';

export default {
  name: "auto2",
  baseUrl: "https://davinciautomation-ydk2419.app.qa-auto2.jivox.com", 
  loginUrl: "https://davinciautomation-ydk2419.app.qa-auto2.jivox.com/login.html", 
  templateAccountId: "15289", 
  davinciAccountName: "DaVinciAccount", 
  davinciAccountId: "15290", 

  // Add user specfic credentials 
  /*
  Use below steps to add user specific credentials
   1. When I enter the username for "username"
   2. And I enter the password for "username"
   */
  credentials: {
    "soumya": {
      chromiumCredentials: {
        username: "soumya+brandstore@jivox.com",
        password: "Jivox123!",
      },
      firefoxCredentials: {
        username: "soumya+brandstore@jivox.com",
        password: "Jivox123!"
      },
      webkitCredentials: {
        username: "soumya+brandstore@jivox.com",
        password: "Jivox123!"
      }
    },
  }, 

  chromiumCredentials: {
    username: "vivekkumar.jha+chrome@jivox.com", 
    password: "Automation@123", 
  },
  firefoxCredentials: {
    username: "vivekkumar.jha+firefox@jivox.com", 
    password: "Automation@123", 
  },
  webkitCredentials: {
    username: "vivekkumar.jha+webkit@jivox.com", 
    password: "Automation@123",
  },

  organization: "DaVinciAutomation",

  ttdAccessToken: "CgsIsImOt9Gu6j0QBRIHNzhpajA3MhogUDFfJ3FBfjhlXD1sXC1cNytGflFSXEUoeV9QWjkuRjcgAQ==", // TODO: Add The Trade Desk access token for QA3 environment

  // Network logging configuration
  networkLogging: {
    level: LoggingLevel.INFO,
    filterByRequestType: true,
    filterByContentType: true,
    excludeNonEssentialHeaders: true,
    excludeBinaryContent: true,
  },
};