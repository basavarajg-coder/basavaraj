import { LoggingLevel } from '../../src/utils/network-logger';

export default {
  name: "qa2",
  baseUrl: "https://davinciautomation-zrv0514.app.qa2.jivox.com",
  loginUrl: "https://davinciautomation-zrv0514.app.qa2.jivox.com/login.html",
  orgId: "org-qa2", 
  templateAccountId: "13301", 
  davinciAccountName: "DaVinciAccount", 
  davinciAccountId: "13302", 
    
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

  
  networkLogging: {
    level: LoggingLevel.INFO,
    filterByRequestType: true,
    filterByContentType: true,
    excludeNonEssentialHeaders: true,
    excludeBinaryContent: true,
  },
};

