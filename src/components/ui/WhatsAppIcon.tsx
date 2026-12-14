export default function WhatsAppIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <path d="M3 21l1.7-4.6A8.7 8.7 0 1 1 7.9 19.4Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path fill="currentColor" d="M8.9 7.3c.3 0 .6 0 .8.5l.9 2c.1.3 0 .5-.2.7l-.6.7c.8 1.6 2 2.8 3.7 3.5l.7-.8c.2-.3.5-.3.8-.2l1.9.9c.4.2.4.4.3.8-.2 1-1.3 1.7-2.2 1.7-1 0-3.2-.5-5.200-2.600C8 12.700 7.200 11.200 7.200 9.900c0-1.200.7-2.300 1.7-2.600Z" />
    </svg>
  );
}
