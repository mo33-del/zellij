const paths={
 whatsapp:<><path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z"/><path d="M9 8.6c.2-.5.5-.6.8-.6h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.5.6c-.1.1-.1.3 0 .5.6 1.1 1.5 1.9 2.6 2.5.2.1.4.1.5 0l.6-.7c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.3.3.5v.5c0 .4-.2.7-.6.9-.7.4-1.6.5-2.6.1-2.1-.8-3.9-2.5-4.8-4.6-.3-.9-.3-1.7-.1-2.2z"/></>,
 arrow:<><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></>,
 hand:<><path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11"/><path d="M11 10.5V4.5a1.5 1.5 0 0 1 3 0V11"/><path d="M14 11V6.5a1.5 1.5 0 0 1 3 0v6.5c0 4-2.5 7-6.5 7-2.6 0-4.2-1.4-5.3-3.4L3.6 13.6a1.4 1.4 0 0 1 2.3-1.6L8 14.5"/></>,
 ruler:<><path d="M3 16.5L16.5 3 21 7.5 7.5 21z"/><path d="M7 12.5l1.8 1.8M10 9.5l1.8 1.8M13 6.5l1.8 1.8"/></>,
 truck:<><path d="M2.5 6.5h11v9.5h-11z"/><path d="M13.5 9.5h4l3 3.2v3.3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></>,
 chat:<><path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/></>,
 check:<path d="M5 12.5l4.2 4L19 7"/>,
 copy:<><path d="M9 9h11v11H9z"/><path d="M5 15H4V4h11v1"/></>,
 mail:<><path d="M3 5.5h18v13H3z"/><path d="M3.5 6l8.5 7 8.5-7"/></>
};
export default function Icon({name,size=18,className}){
 return <svg className={'icon'+(className?' '+className:'')} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{paths[name]}</svg>;
}
