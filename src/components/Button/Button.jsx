import { FaArrowRight } from 'react-icons/fa';

function Button() {
  return (
    <button
      className="bg-[#81FE88] text-[#132E35] rounded-lg py-3 px-4 flex justify-center items-center w-full gap-2 text-lg font-semibold mb-8 cursor-pointer"
      type="button"
    >
      Login
      <FaArrowRight />
    </button>
  );
}

export default Button;
