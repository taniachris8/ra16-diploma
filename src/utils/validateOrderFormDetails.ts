export function isPhoneValid(phone: string) {
  const regex = /^\+?[0-9\s\-()]{10,15}$/;
  return phone.trim().length >= 11 && regex.test(phone);
}

export function isAddressValid(address: string) {
  return address.trim().length > 10;
}
