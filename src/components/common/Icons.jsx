/** @format */

export const SearchIcon = () => {
  return (
    <div>
      <svg
        className="cursor-pointer"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg">
        <path
          d="M11.3332 5.08301C12.4981 5.08296 13.64 5.40852 14.6297 6.02294C15.6195 6.63737 16.4179 7.5162 16.9347 8.56026C17.4515 9.60432 17.6663 10.7721 17.5547 11.9317C17.4431 13.0913 17.0096 14.1967 16.3032 15.123L20.2557 19.0772C20.4051 19.2271 20.4919 19.4284 20.4984 19.64C20.5048 19.8516 20.4305 20.0578 20.2905 20.2166C20.1504 20.3754 19.9552 20.4749 19.7444 20.495C19.5337 20.5151 19.3232 20.4542 19.1557 20.3247L19.0773 20.2555L15.1232 16.303C14.334 16.9048 13.4129 17.3099 12.436 17.485C11.4592 17.6601 10.4547 17.6 9.50567 17.3098C8.55664 17.0195 7.69038 16.5075 6.97855 15.816C6.26671 15.1245 5.72979 14.2734 5.41219 13.3332C5.09459 12.3929 5.00546 11.3906 5.15216 10.4091C5.29887 9.42759 5.67719 8.49513 6.25583 7.68886C6.83447 6.8826 7.59679 6.22572 8.4797 5.77258C9.36262 5.31944 10.3408 5.08306 11.3332 5.08301ZM11.3332 6.74967C10.1176 6.74967 8.9518 7.23256 8.09226 8.0921C7.23272 8.95164 6.74983 10.1174 6.74983 11.333C6.74983 12.5486 7.23272 13.7144 8.09226 14.5739C8.9518 15.4335 10.1176 15.9163 11.3332 15.9163C12.5487 15.9163 13.7145 15.4335 14.5741 14.5739C15.4336 13.7144 15.9165 12.5486 15.9165 11.333C15.9165 10.1174 15.4336 8.95164 14.5741 8.0921C13.7145 7.23256 12.5487 6.74967 11.3332 6.74967Z"
          fill="white"
        />
      </svg>
    </div>
  );
};
export const InboxIcon = ({ onClick, badgeCount = 0, className = "" }) => {
  return (
    <div className={`relative inline-block ${className}`} onClick={onClick}>
      {badgeCount > 0 && (
        <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-[10px] text-white rounded-full w-5 h-5 flex items-center justify-center z-10">
          {badgeCount}
        </span>
      )}
      <svg
        className="cursor-pointer transform transition-transform duration-200 hover:scale-105"
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg">
        <rect
          width="48"
          height="48"
          rx="24"
          fill="url(#paint0_linear_669_1273)"
          fill-opacity="0.24"
        />
        <path
          d="M29.6647 22.7451L25.7768 25.9065C25.0422 26.4893 24.0088 26.4893 23.2742 25.9065L19.3535 22.7451"
          stroke="white"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M28.7953 33.375C31.4564 33.3823 33.25 31.1959 33.25 28.5086V22.4988C33.25 19.8115 31.4564 17.625 28.7953 17.625H20.2047C17.5436 17.625 15.75 19.8115 15.75 22.4988V28.5086C15.75 31.1959 17.5436 33.3823 20.2047 33.375H28.7953Z"
          stroke="white"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <defs>
          <linearGradient
            id="paint0_linear_669_1273"
            x1="1.91334e-07"
            y1="23.3846"
            x2="48"
            y2="23.3846"
            gradientUnits="userSpaceOnUse">
            <stop stop-color="#D136F6" />
            <stop offset="1" stop-color="#6C5DD3" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};
export const NotificationsIcons = ({
  onClick,
  badgeCount = 0,
  className = "",
}) => {
  return (
    <div className={`relative inline-block ${className}`} onClick={onClick}>
      {badgeCount > 0 && (
        <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-[10px] text-white rounded-full w-5 h-5 flex items-center justify-center z-10">
          {badgeCount}
        </span>
      )}
      <svg
        className="cursor-pointer transform transition-transform duration-200 hover:scale-105"
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg">
        <rect
          width="48"
          height="48"
          rx="24"
          fill="url(#paint0_linear_669_1277)"
          fill-opacity="0.24"
        />
        <path
          d="M23.9745 15C25.9211 14.9974 27.7923 15.7528 29.1915 17.1062C30.5908 18.4595 31.4082 20.3044 31.4705 22.25L31.4745 22.5V26.597L32.8545 29.753C32.9375 29.9432 32.9719 30.151 32.9545 30.3578C32.9371 30.5646 32.8685 30.7638 32.7549 30.9374C32.6413 31.111 32.4862 31.2537 32.3037 31.3524C32.1212 31.4511 31.917 31.5029 31.7095 31.503L26.9745 31.506C26.9755 32.287 26.672 33.0376 26.1283 33.5983C25.5846 34.159 24.8437 34.4856 24.0631 34.5086C23.2824 34.5317 22.5235 34.2494 21.9477 33.7217C21.3719 33.1941 21.0246 32.4627 20.9795 31.683L20.9745 31.503H16.2495C16.0423 31.5028 15.8385 31.4511 15.6562 31.3526C15.4739 31.254 15.319 31.1118 15.2053 30.9386C15.0915 30.7654 15.0226 30.5667 15.0047 30.3603C14.9868 30.1538 15.0204 29.9462 15.1025 29.756L16.4745 26.598V22.5C16.4745 18.345 19.8265 15 23.9745 15ZM25.4745 31.504L22.4745 31.506C22.4745 31.8913 22.6227 32.2619 22.8884 32.5408C23.1542 32.8198 23.5171 32.9859 23.9019 33.0045C24.2868 33.0231 24.6641 32.893 24.9555 32.641C25.247 32.389 25.4304 32.0345 25.4675 31.651L25.4735 31.504H25.4745ZM23.9745 16.5C20.6545 16.5 17.9745 19.174 17.9745 22.5V26.91L16.6305 30.004H31.3275L29.9745 26.911V22.513L29.9705 22.288C29.9186 20.7334 29.2638 19.2601 28.1446 18.1798C27.0255 17.0995 25.53 16.4971 23.9745 16.5Z"
          fill="white"
        />
        <defs>
          <linearGradient
            id="paint0_linear_669_1277"
            x1="1.91334e-07"
            y1="23.3846"
            x2="48"
            y2="23.3846"
            gradientUnits="userSpaceOnUse">
            <stop stop-color="#D136F6" />
            <stop offset="1" stop-color="#6C5DD3" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};
export const AchivementIcon = () => {
  return (
    <>
      <svg
        className="cursor-pointer"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg">
        <g clip-path="url(#clip0_669_1287)">
          <path
            d="M12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20Z"
            fill="#FFC876"
          />
          <path
            d="M12 16.5H9.732L10.868 14.5215H13.132L14.268 16.5H12ZM10.8685 9.478H10.868L9.732 7.5H14.268L13.132 9.478H10.868H10.8685ZM15.868 14.2475H15.867H15.868L14.7315 16.2265L13.5995 14.248H13.6L14.7315 12.269H17L15.868 14.2475ZM8.132 9.748L9.268 7.7695L10.4 9.748L9.268 11.726H7L8.132 9.748ZM10.3995 14.248H10.4L9.268 16.2265L8.132 14.248L7 12.2685H9.268L10.4 14.247L10.3995 14.248ZM15.868 9.748L17 11.7265H14.732L13.5995 9.748L14.7315 7.7695L15.868 9.748Z"
            fill="white"
          />
        </g>
        <defs>
          <clipPath id="clip0_669_1287">
            <rect
              width="16"
              height="16"
              fill="white"
              transform="translate(4 4)"
            />
          </clipPath>
        </defs>
      </svg>
    </>
  );
};
export const ProfileIcon = ({ onClick, className = "" }) => {
  return (
    <div
      onClick={onClick}
      className={`inline-flex items-center justify-center rounded-full transition-transform duration-200 hover:scale-105 cursor-pointer ${className}`}
      aria-label="Profile">
      <div className="bg-[#AC6AFF] rounded-full  shadow-[0_10px_25px_rgba(172,106,255,0.22)] hover:shadow-[0_12px_35px_rgba(172,106,255,0.28)]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 640 640"
          className="fill-[#2b2733] w-10 h-10">
          <path d="M463 448.2C440.9 409.8 399.4 384 352 384L288 384C240.6 384 199.1 409.8 177 448.2C212.2 487.4 263.2 512 320 512C376.8 512 427.8 487.3 463 448.2zM64 320C64 178.6 178.6 64 320 64C461.4 64 576 178.6 576 320C576 461.4 461.4 576 320 576C178.6 576 64 461.4 64 320zM320 336C359.8 336 392 303.8 392 264C392 224.2 359.8 192 320 192C280.2 192 248 224.2 248 264C248 303.8 280.2 336 320 336z" />
        </svg>
      </div>
    </div>
  );
};