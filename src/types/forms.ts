export type ActionResult<T = void> =
  | { success: true; data?: T }
  | { success: false; error: 'validation'; fields: Record<string, string> }
  | { success: false; error: 'server' }

export interface FormSubmission {
  id: string
  timestamp: string
  name: string
  society: string
  units: number
  whatsapp: string
  inquiryType: InquiryType
  message?: string
  whatsappDelivered: boolean
}

export type InquiryType = 'demo' | 'whitelabel'
