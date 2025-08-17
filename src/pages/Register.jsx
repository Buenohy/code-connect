import Account from '../components/Account/Account';
import Button from '../components/Button/Button';
import InputTest from '../components/Input/InputTest';
import Social from '../components/Social/Social';
import SubTitle from '../components/SubTitle/SubTitle';
import Title from '../components/Title/Title';

import ImagemLogo from '../../public/img/imagem-login.png';
import TestInput from '../components/TesteInput/TestInput';

function Register() {
  return (
    <>
      <div className="bg-[#171d1f] flex flex-col rounded-2xl py-8 px-4 m-4 md:mx-14 md:my-20 md:px-16 md:py-14 lg:flex-row lg:gap-20">
        <div>
          <img className="w-2xl lg:w-full" src={ImagemLogo} alt="" />
        </div>

        <div>
          <div className="flex flex-col justify-items-start gap-6 mb-10">
            <Title title="Cadastro" />
            <SubTitle title="Olá! Preencha seus dados." />
          </div>
          <div>
            <TestInput
              id="userLoginName"
              name="name"
              title="Nome"
              placeholder="Nome completo"
              type="text"
              required="required"
            />
            <TestInput
              id="userEmail"
              name="email"
              title="Email"
              placeholder="Digite seu email"
              type="text"
              required="required"
            />
            <TestInput
              id="userPassword"
              name="password"
              title="Senha"
              placeholder="******"
              type="text"
              required="required"
            />
          </div>
          <Button />
          <div>
            <h3 className="text-center mb-2 text-sm">
              --- ou entre com outras contas ---
            </h3>
          </div>
          <div>
            <Social />
          </div>
          <Account />
        </div>
      </div>
    </>
  );
}

export default Register;
