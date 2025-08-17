function InputTest () {
  return (
    <form className="mb-8" action="">
      <div className="mb-4">
      <label className="text-lg font-normal" htmlFor="">Email ou usuário</label>
      <input className="bg-[#888888] rounded-sm py-2 px-4 text-[#171D1F] w-full font-normal text-base" type="text" name="name" placeholder="usuario123"/>
      </div>
      <div className="mb-2">
      <label className="text-lg font-normal" htmlFor="">Senha</label>
      <input className="bg-[#888888] rounded-sm py-2 px-4 text-[#171D1F] w-full font-normal text-base" type="password" name="password" placeholder="******"/>
      </div>
      <div className="flex justify-between">
        <div className="flex gap-2">
          <input type="checkbox" name="checkbox" id="checkbox" />
          <label htmlFor="checkbox">Lembrar-me</label>
        </div>
        <a href="#">Esqueci a senha</a>
      </div>
    </form>
  )
}

export default InputTest