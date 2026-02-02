 importCRMObjects,
  goldenConfig,
  startDataPullJob,
  dataPullStatus
  dataPullStatus,
  crmAuthorize,
  connection
} from "@/utils/endpoints";

import {
  crmConfigurationsMock,
  crmObjectConfigMock,
  crmFieldConfigMock,
  importFieldConfigMock,
  importObjectConfigMock,
  goldenConfigMock,
  dataPullStatusMock,
  faqsMock,
  configurationReviewMock,
  crmStatusMock,
  useBulkApiMock,
  fetchBulkApiMock,
  advancedSettingMock,
} from "@/utils/mockData/mockData";

const NETWORK_DELAY = {
@@ -55,11 +47,8 @@ export const fetchFAQS = (shouldFail = false) => {
// 0. CRM Connection Status
export const fetchCRMStatus = async () => {
  try {
    // const resp = await axios.get(crmStatus);
    // return resp.data;
    return new Promise(resolve => {
      setTimeout(() => resolve(crmStatusMock), NETWORK_DELAY.SHORT);
    });
    const resp = await axios.get(crmStatus);
    return resp.data;
  } catch (error) {
    throw error;
  }
@@ -68,23 +57,17 @@ export const fetchCRMStatus = async () => {
// 1. Bulk API Usage
export const fetchBulkApiUsage = async () => {
  try {
    // const resp = await axios.get(useBulkApi);
    // return resp.data;
    return new Promise(resolve => {
      setTimeout(() => resolve(fetchBulkApiMock), NETWORK_DELAY.SHORT);
    });
    const resp = await axios.get(useBulkApi);
    return resp.data;
  } catch (error) {
    throw error;
  }
};

export const updateBulkApiUsage = async (payload) => {
  try {
    // const resp = await axios.post(useBulkApi, payload);
    // return resp.data;
    return new Promise(resolve => {
      setTimeout(() => resolve(useBulkApiMock), NETWORK_DELAY.SHORT);
    });
    const resp = await axios.post(useBulkApi, payload);
    return resp.data;
  } catch (error) {
    throw error;
  }
@@ -93,170 +76,123 @@ export const updateBulkApiUsage = async (payload) => {
// 2. Advanced Settings
export const fetchAdvancedSetting = async () => {
  try {
    // const resp = await axios.get(advancedSetting);
    // return resp.data;
    return new Promise(resolve => {
      setTimeout(() => resolve(advancedSettingMock), NETWORK_DELAY.SHORT);
    });
    const resp = await axios.get(advancedSetting);
    return resp.data;
  } catch (error) {
    throw error;
  }
};

export const updateAdvancedSetting = async (payload) => {
  try {
    // const resp = await axios.post(advancedSetting, payload);
    // return resp.data;
    return new Promise(resolve => {
      setTimeout(() => resolve({
        success: true,
        message: "Updated config for crm type salesforce",
        code: "DASHBOARD_CONFIGURATION_SUCCESS"
      }), NETWORK_DELAY.SHORT);
    });
    const resp = await axios.post(advancedSetting, payload);
    return resp.data;
  } catch (error) {
    throw error;
  }
};

// 3. Fetch Configuration Review
export const fetchConfigurationReview = async () => {
export const fetchConfiguration = async () => {
  try {
    // const resp = await axios.get(configurationReview);
    // return resp.data;
    return new Promise(resolve => {
      setTimeout(() => resolve(configurationReviewMock), NETWORK_DELAY.MEDIUM);
    });
    const resp = await axios.get(crmConfigurations);
    return resp.data;
  } catch (error) {
    throw error;
  }
};


// 1. CRM Configurations Dashboard
export const fetchCRMConfigurations = async () => {
  // const resp = await axios.get(crmConfigurations);
  // return resp.data;

  return new Promise(resolve => {
    setTimeout(() => resolve(crmConfigurationsMock), NETWORK_DELAY.MEDIUM);
  });
};

// 3. CRM Object Configuration
// 5. CRM Object Configuration
export const fetchCRMObjectConfig = async () => {
  try {
    // const resp = await axios.get(crmObjectConfig);
    // return resp.data;
    return new Promise(resolve => {
      setTimeout(() => resolve(crmObjectConfigMock), NETWORK_DELAY.MEDIUM);
    });
    const resp = await axios.get(crmObjectConfig);
    return resp.data;
  } catch (error) {
    throw error;
  }
};

export const updateCRMObjectConfig = async (payload) => {
  try {
    // const resp = await axios.post(crmObjectConfig, payload);
    // return resp.data;
    return new Promise(resolve => {
      setTimeout(() => resolve({
        success: true,
        message: "Updated config for crm type salesforce",
        code: "DATASET_CONFIGURATION_SUCCESS"
      }), NETWORK_DELAY.SHORT);
    });
    const resp = await axios.post(crmObjectConfig, payload);
    return resp.data;
  } catch (error) {
    throw error;
  }
};

// 3. CRM Field Configuration
// 7. CRM Field Configuration
export const fetchCRMFieldConfig = async (crmType = 'salesforce', crmObjectType) => {
  try {
    // const resp = await axios.get(`${crmFieldConfig}?crm_type=${crmType}&crm_object_type=${crmObjectType}`);
    // return resp.data;
    return new Promise(resolve => {
      setTimeout(() => resolve(crmFieldConfigMock), NETWORK_DELAY.MEDIUM);
    });
    const resp = await axios.get(`${crmFieldConfig}?crm_type=${crmType}&crm_object_type=${crmObjectType}`);
    return resp.data;
  } catch (error) {
    throw error;
  }
};

export const updateCRMFieldConfig = async (payload) => {
  try {
    // const resp = await axios.post(crmFieldConfig, payload);
    // return resp.data;
    return new Promise(resolve => {
      setTimeout(() => resolve({
        success: true,
        message: "Updated config for crm type salesforce",
        code: "FIELD_CONFIGURATION_SUCCESS"
      }), NETWORK_DELAY.SHORT);
    });
    const resp = await axios.post(crmFieldConfig, payload);
    return resp.data;
  } catch (error) {
    throw error;
  }
};

// 4. Import CRM Fields
// 9. Import CRM Fields
export const fetchImportCRMFields = async (crmType = 'salesforce', crmObjectType) => {
  try {
    // const resp = await axios.get(`${importCRMFields}?crm_type=${crmType}&crm_object_type=${crmObjectType}`);
    // return resp.data;
    return new Promise(resolve => {
      setTimeout(() => resolve(importFieldConfigMock), NETWORK_DELAY.SHORT);
    });
    const resp = await axios.get(`${importCRMFields}?crm_type=${crmType}&crm_object_type=${crmObjectType}`);
    return resp.data;
  } catch (error) {
    throw error;
  }
};

// 5. Import CRM Objects
// 10. Import CRM Objects
export const fetchImportCRMObjects = async (crmType = 'salesforce') => {
  try {
    // const resp = await axios.get(`${importCRMObjects}?crm_type=${crmType}`);
    // return resp.data;
    return new Promise(resolve => {
      setTimeout(() => resolve(importObjectConfigMock), NETWORK_DELAY.MEDIUM);
    });
    const resp = await axios.get(`${importCRMObjects}?crm_type=${crmType}`);
    return resp.data;
  } catch (error) {
    throw error;
  }
};

// 6. Golden Config
// 11. Golden Config
export const fetchGoldenConfig = async () => {
  // const resp = await axios.get(goldenConfig);
  // return resp.data;

  return new Promise(resolve => {
    setTimeout(() => resolve(goldenConfigMock), NETWORK_DELAY.MEDIUM);
  });
  const resp = await axios.get(goldenConfig);
  return resp.data;
};

// 7. Start Data Pull Job
export const startDataPull = async () => {
  // const resp = await axios.post(startDataPullJob);
  // return resp.data;

  return new Promise(resolve => {
    setTimeout(() => resolve({
      success: true,
      message: "Current quarter Data Pull Job Initiated successfully",
      code: "DATA_PULL_JOB_INITITATED"
    }), NETWORK_DELAY.SHORT);
  });
// 12. Start Data Pull Job
export const startDataPull = async (payload) => {
  const resp = await axios.post(startDataPullJob, payload);
  return resp.data;
};

// 8. Data Pull Status
// 13. Data Pull Status
export const fetchDataPullStatus = async () => {
  // const resp = await axios.get(dataPullStatus);
  // return resp.data;
  const resp = await axios.get(dataPullStatus);
  return resp.data;
};

  return new Promise(resolve => {
    setTimeout(() => resolve(dataPullStatusMock), NETWORK_DELAY.LONG);
  });
// 14. CRM Connection Status
export const getCrmAuthorize = async (crmType = 'salesforce', domain = 'domain') => {
  try {
    const resp = await axios.get(`${crmAuthorize}?crm_type=${crmType}&key=${domain}&value=${window.location.origin}`);
    return resp.data;
  } catch (error) {
    throw error;
  }
};

export const disableConnection = async (payload) => {
  try {
    const resp = await axios.post(connection, payload);
    return resp.data;
  } catch (error) {
    throw error;
  }
};
