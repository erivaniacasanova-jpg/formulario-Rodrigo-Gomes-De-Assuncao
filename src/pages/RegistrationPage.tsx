function RegistrationPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center px-4 py-12">
      <div className="max-w-4xl w-full">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <h1 className="text-4xl md:text-5xl font-bold text-center text-slate-800 mb-8">
            Seja bem-vindo ao Registro de Associados
          </h1>

          <div className="mb-8 flex justify-center">
            <div className="w-full max-w-2xl">
              <video
                className="w-full rounded-lg shadow-lg"
                style={{
                  aspectRatio: '16/9',
                  maxHeight: '400px'
                }}
                controls
                controlsList="nodownload"
                src="https://qkbeuebapuqnlpjgcvxb.supabase.co/storage/v1/object/public/ativacao/cadastro.mp4"
              >
                Seu navegador não suporta a reprodução de vídeos.
              </video>
            </div>
          </div>

          <div className="flex justify-center">
            <a
              href="https://federalassociados.com.br/pbi/cadastro/15828214102025102725"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              Realizar Cadastro
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RegistrationPage;
