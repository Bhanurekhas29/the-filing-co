import { apiBase } from '../config/brand'

async function request(path, body) {
  let response
  const isForm = body instanceof FormData
  try {
    response = await fetch(`${apiBase}/${path}`, {
      method: body ? 'POST' : 'GET',
      credentials: 'include',
      headers: body && !isForm ? { 'Content-Type': 'application/json' } : undefined,
      body: isForm ? body : body ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new Error('Cannot reach the server. Please try again.')
  }
  const data = await response.json().catch(() => null)
  if (!response.ok || !data?.ok) {
    throw Object.assign(new Error(data?.error ?? 'Cannot reach the server. Please try again.'), { status: response.status, fields: data?.fields })
  }
  return data
}

export const login = (username, password) => request('auth/login.php', { username, password })
export const logout = () => request('auth/logout.php', {})
export const currentAdmin = () => request('auth/me.php')
export const forgotPassword = (email) => request('auth/forgot-password.php', { email })
export const getAdminHeader = () => request('admin/header.php')
export const saveHeader = (header) => request('admin/header.php', header)
export const getBrand = () => request('brand.php')
export const getAdminBrand = () => request('admin/brand.php')
export const saveBrand = (formData) => request('admin/brand.php', formData)
export const getHeader = () => request('header.php')
export const getFloating = () => request('floating.php')
export const getAdminFloating = () => request('admin/floating.php')
export const saveFloating = (floating) => request('admin/floating.php', floating)
export const getFooter = () => request('footer.php')
export const getAdminFooter = () => request('admin/footer.php')
export const saveFooter = (footer) => request('admin/footer.php', footer)
export const getPage = (key) => request(`page.php?key=${key}`)
export const getAdminPage = (key) => request(`admin/page.php?key=${key}`)
export const saveAdminPage = (key, formData) => request(`admin/page.php?key=${key}`, formData)
export const getEnquiries = (query) => request(`admin/enquiries.php?${query}`)
export const updateEnquiry = (id, action) => request('admin/enquiries.php', { id, action })
export const getEnquiry = (id) => request(`admin/enquiries.php?id=${id}`)
export const searchAdmin = (text) => request(`admin/search.php?q=${encodeURIComponent(text)}`)
export const getNotifications = () => request('admin/notifications.php')
export const markAllRead = () => request('admin/notifications.php', { action: 'read_all' })
export const changePassword = (passwords) => request('admin/password.php', passwords)
export const getUsers = (query) => request(`admin/users.php?${query}`)
export const checkUserValue = (field, value, id) => request(`admin/users.php?check=${field}&value=${encodeURIComponent(value)}&id=${id}`)
export const saveUser = (user) => request('admin/users.php', user)
export const setUserStatus = (id, status) => request('admin/users.php', { action: 'status', id, status })
export const getSeo = (key) => request(`seo.php?key=${key}`)
export const getAdminSeo = () => request('admin/seo.php')
export const saveSeo = (pages) => request('admin/seo.php', { pages })
export const getDashboard = () => request('admin/dashboard.php')
export const enquiryExportUrl = (query) => `${apiBase}/admin/enquiries-export.php?${query}`
export const getEmailSettings = () => request('admin/email.php')
export const saveEmailSettings = (settings) => request('admin/email.php', settings)
export const sendTestEmail = (to) => request('admin/email.php', { action: 'test', to })
export const sendEnquiry = (enquiry) => request('enquiries/submit.php', enquiry)
