export const API_URL = process.env.NEXT_PUBLIC_API_URL;

import DOMPurify from 'dompurify';
export const sanitizedHtml = (html:string) => {
  return {
    __html: DOMPurify.sanitize(html)
  };
};
export  const sanitizedData = (data:string)=>{
  return DOMPurify.sanitize(data);
}