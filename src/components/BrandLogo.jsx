export default function BrandLogo() {
  return (
    <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-orange-400/35 bg-gradient-to-br from-orange-500 via-orange-600 to-amber-600 shadow-lg shadow-orange-600/30">
      <svg
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-white"
        aria-hidden="true"
      >
        {/* Bingkai teras / layar kampanye */}
        <path
          d="M6 10.5C6 8.567 7.567 7 9.5 7H22.5C24.433 7 26 8.567 26 10.5V21.5C26 23.433 24.433 25 22.5 25H14L9 29V25H9.5C7.567 25 6 23.433 6 21.5V10.5Z"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Gelombang pancaran / spotlight iklan */}
        <path
          d="M12.5 16.5L16.2 12.8L19.2 15.8L22.5 12.5"
          stroke="#FEF08A"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M29 11.5C30.3 13.1 31 15.2 31 17.5C31 19.8 30.3 21.9 29 23.5"
          stroke="#FEF08A"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}