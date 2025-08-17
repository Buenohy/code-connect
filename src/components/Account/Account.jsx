import { FaClipboardList } from 'react-icons/fa';

function Account() {
  return (
    <div>
      <a className="flex justify-center gap-2 mb-2 text-sm" href="#">
        Ainda não tem conta?
      </a>
      <div className="flex text-[#81FE88] justify-center items-center gap-3">
        <a className="text-lg" href="#">
          Crie seu cadastro!
        </a>
        <FaClipboardList />
      </div>
    </div>
  );
}

export default Account;
