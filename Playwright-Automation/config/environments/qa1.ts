import { LoggingLevel } from '../../src/utils/network-logger';

export default {
  name: "qa1",
  baseUrl: "https://davinciautomation-kga8360.app.qa1.jivox.com", 
  loginUrl: "https://davinciautomation-kga8360.app.qa1.jivox.com/login.html", 
  orgId: "org-qa1",
  templateAccountId: "10247", 
  davinciAccountName: "DaVinciAccount", 
  davinciAccountId: "10248", 

  // Add user specfic credentials 
  /*
  Use below steps to add user specific credentials
   1. When I enter the username for "username"
   2. And I enter the password for "username"
   */
  credentials: {
    "ishanparnami": {
      chromiumCredentials: {
        username: "ishan.parnami+chrome@jivox.com",
        password: "J!vox123",
      },
      firefoxCredentials: {
        username: "ishan.parnami+firefox@jivox.com",
        password: "J!vox123"
      },
      webkitCredentials: {
        username: "ishan.parnami+webkit@jivox.com",
        password: "J!vox123"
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