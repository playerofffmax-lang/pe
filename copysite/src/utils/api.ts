const getApiUrl = () => {
  const customDomain = import.meta.env.VITE_CUSTOM_API_DOMAIN;
  return customDomain ? `${customDomain}/api` : '/api';
};

export async function searchMobile(mobileNumber: string, captchaToken: string): Promise<any> {
  try {
    const response = await fetch(getApiUrl(), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        mobile: mobileNumber,
        captchaToken
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || 'Failed to fetch details');
    }

    const data = await response.json();

    if (data.error) {
      throw new Error(data.error);
    }

    return data;
  } catch (error) {
    console.error('API error:', error);
    throw error;
  }
}

export function validateIndianMobile(number: string): boolean {
  const cleaned = number.replace(/\D/g, '');
  const indianMobileRegex = /^[6-9]\d{9}$/;
  return indianMobileRegex.test(cleaned);
}

export function formatMobileNumber(number: string): string {
  return number.replace(/\D/g, '');
}
