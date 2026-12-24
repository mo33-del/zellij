const paths={
 whatsapp:<><path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z"/><path d="M9 8.6c.2-.5.5-.6.8-.6h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.5.6c-.1.1-.1.3 0 .5.6 1.1 1.5 1.9 2.6 2.5.2.1.4.1.5 0l.6-.7c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.3.3.5v.5c0 .4-.2.7-.6.9-.7.4-1.6.5-2.6.1-2.1-.8-3.9-2.5-4.8-4.6-.3-.9-.3-1.7-.1-2.2z"/></>,
 arrow:<><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></>,
 hand:<><path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11"/><path d="M11 10.5V4.5a1.5 1.5 0 0 1 3 0V11"/><path d="M14 11V6.5a1.5 1.5 0 0 1 3 0v6.5c0 4-2.5 7-6.5 7-2.6 0-4.2-1.4-5.3-3.4L3.6 13.6a1.4 1.4 0 0 1 2.3-1.6L8 14.5"/></>,
 ruler:<><path d="M3 16.5L16.5 3 21 7.5 7.5 21z"/><path d="M7 12.5l1.8 1.8M10 9.5l1.8 1.8M13 6.5l1.8 1.8"/></>,
 truck:<><path d="M2.5 6.5h11v9.5h-11z"/><path d="M13.5 9.5h4l3 3.2v3.3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></>,
 chat:<><path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/></>,
 check:<path d="M5 12.5l4.2 4L19 7"/>,
 copy:<><path d="M9 9h11v11H9z"/><path d="M5 15H4V4h11v1"/></>,
 mail:<><path d="M3 5.5h18v13H3z"/><path d="M3.5 6l8.5 7 8.5-7"/></>,
 drop:<><path d="M12 3.5c3.2 4 5.5 7.1 5.5 10a5.5 5.5 0 0 1-11 0c0-2.9 2.3-6 5.5-10z"/><path d="M9.5 14.5a2.6 2.6 0 0 0 2.5 2.5"/></>,
 sun:<><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></>,
 palette:<><path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.2 0 1.8-.8 1.8-1.7 0-1.3-1.2-1.6-1.2-2.8 0-1 .8-1.6 1.8-1.6h2.1c2 0 4-1.5 4-4.2C20.5 6.6 16.7 3.5 12 3.5z"/><circle cx="7.8" cy="11.5" r="1"/><circle cx="10" cy="7.5" r="1"/><circle cx="14.5" cy="7.5" r="1"/></>,
 shield:<><path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6z"/><path d="M8.8 12.2l2.2 2.2 4.2-4.4"/></>,
 arch:<><path d="M5 21V10a7 7 0 0 1 14 0v11"/><path d="M8.5 21v-9a3.5 3.5 0 0 1 7 0v9"/><path d="M3 21h18"/></>,
 leaf:<><path d="M5 19c0-8 5.5-13.5 14.5-14-.5 9-6 14.5-14 14.5z"/><path d="M5 19.5C8 15.5 11 12.5 15 9.5"/></>,
 door:<><path d="M6 21V4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21"/><path d="M3.5 21h17"/><circle cx="14.8" cy="12.5" r=".9"/></>,
 building:<><path d="M4.5 21V5.5L12 3l7.5 2.5V21"/><path d="M3 21h18M9 21v-4h6v4M8.5 8.5h1M14.5 8.5h1M8.5 12.5h1M14.5 12.5h1"/></>,
 tools:<><path d="M14.5 5.5a4 4 0 0 0 4.8 5L12 17.8 9 20.8 3.2 15l3-3 7.3-7.3a4 4 0 0 0 1 .8z"/><path d="M6.5 14.5l3 3"/></>,
 sparkle:<><path d="M12 3.5l1.8 5.2 5.2 1.8-5.2 1.8L12 17.5l-1.8-5.2L5 10.5l5.2-1.8z"/><path d="M18.5 16.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/></>,
 book:<><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/></>,
 swatch:<><rect x="3.5" y="3.5" width="7" height="7" rx="1"/><rect x="13.5" y="3.5" width="7" height="7" rx="1"/><rect x="3.5" y="13.5" width="7" height="7" rx="1"/><path d="M17 13.5l3.5 3.5-3.5 3.5-3.5-3.5z"/></>
};
export default function Icon({name,size=18,className}){
 return <svg className={'icon'+(className?' '+className:'')} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{paths[name]}</svg>;
}
