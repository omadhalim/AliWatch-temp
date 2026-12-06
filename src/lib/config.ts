export const serverApi: string = `${process.env.REACT_APP_API_URL}`;

/** Same rule as the backend: free delivery from $10,000, otherwise $100 */
export const FREE_DELIVERY_THRESHOLD = 10000;
export const DELIVERY_FEE = 100;
export const calculateDelivery = (amount: number) =>
  amount === 0 || amount >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;

export const Messages = {
  error1: "Something went wrong!",
  error2: "Please login first!",
  error3: "Please fulfill all inputs!",
  error4: "Message is empty",
  error5: "Only images with jpeg, jpg, png or webp format allowed!",
};

/** "$14,500" */
export const formatPrice = (value: number) =>
  "$" + Math.round(value || 0).toLocaleString("en-US");

/** "PATEK_PHILIPPE" -> "Patek Philippe", "TAG_HEUER" -> "TAG Heuer" */
export const humanize = (value?: string) => {
  if (!value) return "";
  if (value === "TAG_HEUER") return "TAG Heuer";
  if (value === "IWC" || value === "GMT") return value;
  return value
    .split("_")
    .map((word) => word.charAt(0) + word.slice(1).toLowerCase())
    .join(" ");
};

/** Full URL of an image stored on the backend (uploads/...) */
export const imageUrl = (path?: string) =>
  path ? `${serverApi}/${path}` : "/icons/noimage-list.svg";
