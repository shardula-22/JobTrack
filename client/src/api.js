
const API_URL = "http://localhost:5000/api/applications";
const INTERVIEW_API_URL = "http://localhost:5000/api/interviews";
const COMPANY_API_URL = "http://localhost:5000/api/companies";

// Common response handler
const handleResponse = async (response) => {
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong.");
  }

  return data;
};

// ================= APPLICATION APIs =================

export const getApplications = async () => {
  const response = await fetch(API_URL);
  return handleResponse(response);
};

export const addApplication = async (application) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(application),
  });
  return handleResponse(response);
};

export const updateApplication = async (id, application) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(application),
  });
  return handleResponse(response);
};

export const deleteApplication = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
  return handleResponse(response);
};

// ================= INTERVIEW APIs =================

export const getInterviews = async () => {
  const response = await fetch(INTERVIEW_API_URL);
  return handleResponse(response);
};

export const addInterview = async (interview) => {
  const response = await fetch(INTERVIEW_API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(interview),
  });
  return handleResponse(response);
};

export const updateInterview = async (id, interview) => {
  const response = await fetch(`${INTERVIEW_API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(interview),
  });
  return handleResponse(response);
};

export const deleteInterview = async (id) => {
  const response = await fetch(`${INTERVIEW_API_URL}/${id}`, {
    method: "DELETE",
  });
  return handleResponse(response);
};

// ================= COMPANY APIs =================

export const getCompanies = async () => {
  const response = await fetch(COMPANY_API_URL);
  return handleResponse(response);
};

export const addCompany = async (company) => {
  const response = await fetch(COMPANY_API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(company),
  });
  return handleResponse(response);
};

export const updateCompany = async (id, company) => {
  const response = await fetch(`${COMPANY_API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(company),
  });
  return handleResponse(response);
};

export const deleteCompany = async (id) => {
  const response = await fetch(`${COMPANY_API_URL}/${id}`, {
    method: "DELETE",
  });
  return handleResponse(response);
};
