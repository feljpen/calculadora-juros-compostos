
import React from 'react';

const ExplanationSection: React.FC = () => {
  return (
    <div className="mt-12 space-y-12 text-gray-700 leading-relaxed max-w-4xl mx-auto">
      {/* Steps Section */}
      <section className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold text-[#8b0000] mb-6">Como utilizar o simulador?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#8b0000] text-white flex items-center justify-center font-bold">1</div>
            <p><span className="font-semibold">Valor Inicial:</span> Insira o montante que você já possui ou pretende depositar no primeiro dia.</p>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#8b0000] text-white flex items-center justify-center font-bold">2</div>
            <p><span className="font-semibold">Valor Mensal:</span> Informe quanto pretende poupar e investir todos os meses.</p>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#8b0000] text-white flex items-center justify-center font-bold">3</div>
            <p><span className="font-semibold">Taxa de Juros:</span> Defina a rentabilidade esperada. Você pode escolher se a taxa é mensal ou anual.</p>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#8b0000] text-white flex items-center justify-center font-bold">4</div>
            <p><span className="font-semibold">Tempo:</span> Determine por quanto tempo o dinheiro ficará aplicado (meses ou anos).</p>
          </div>
        </div>
        <div className="mt-8 text-center border-t pt-6">
          <p className="text-sm italic">Após preencher, clique em <span className="font-bold text-[#8b0000]">Calcular</span> para ver a mágica dos juros sobre juros em ação!</p>
        </div>
      </section>

      {/* Content Section */}
      <section className="space-y-6 px-4">
        <h2 className="text-3xl font-bold text-gray-900 border-l-4 border-[#8b0000] pl-4">Entenda a Lógica dos Juros Compostos</h2>
        
        <p>A fórmula base para o cálculo é <strong>M = C (1+i)^t</strong>. Onde:</p>
        <ul className="list-disc pl-8 space-y-2">
          <li><strong>M:</strong> Montante (valor final)</li>
          <li><strong>C:</strong> Capital Inicial</li>
          <li><strong>i:</strong> Taxa de juros (decimal)</li>
          <li><strong>t:</strong> Tempo</li>
        </ul>

        <h3 className="text-2xl font-bold text-gray-800 mt-8">Por que eles são tão poderosos?</h3>
        <p>
          Diferente dos juros simples, onde o rendimento é calculado apenas sobre o capital inicial, nos <strong>juros compostos</strong>, 
          o rendimento do mês anterior passa a render juros também. É o que chamamos de "juros sobre juros". No longo prazo, isso gera uma 
          curva exponencial, transformando pequenos aportes constantes em fortunas significativas.
        </p>

        <div className="bg-maroon-50 border-l-4 border-[#8b0000] p-4 bg-red-50">
          <p className="text-[#8b0000] font-medium">
            "Os juros compostos são a oitava maravilha do mundo. Aquele que entende, ganha; aquele que não entende, paga."
            <br/><span className="text-sm">— Albert Einstein</span>
          </p>
        </div>

        <h3 className="text-2xl font-bold text-gray-800 mt-8">Onde eles são aplicados?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 border border-gray-200 rounded-lg">
            <h4 className="font-bold text-[#8b0000] mb-2 text-lg">Investimentos</h4>
            <p className="text-sm">Renda fixa (CDB, Tesouro), ações e dividendos reinvestidos utilizam este modelo para multiplicar seu patrimônio.</p>
          </div>
          <div className="p-4 border border-gray-200 rounded-lg">
            <h4 className="font-bold text-[#8b0000] mb-2 text-lg">Dívidas</h4>
            <p className="text-sm">Cartão de crédito e cheque especial são os vilões aqui. A dívida cresce exponencialmente se não for quitada.</p>
          </div>
          <div className="p-4 border border-gray-200 rounded-lg">
            <h4 className="font-bold text-[#8b0000] mb-2 text-lg">Financiamentos</h4>
            <p className="text-sm">A maioria dos financiamentos de longo prazo utiliza tabelas que incidem juros compostos sobre o saldo devedor.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ExplanationSection;
