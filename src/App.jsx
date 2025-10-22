import React, { useState } from 'react';
import axios from 'axios';

function App() {
    const [formData, setFormData] = useState({
        nome: '',
        idade: '',
        instituicaoEnsinoMedio: '',
        cursoDesejado: '',
        instituicaoGraduacao: '',
        objetivos: '',
    });
    const [curriculoPdf, setCurriculoPdf] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleFileChange = (e) => {
        setCurriculoPdf(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!curriculoPdf) {
            setError('Por favor, anexe o PDF do currículo.');
            return;
        }

        setIsLoading(true);
        setError('');

        // Usamos FormData para enviar arquivos (multipart/form-data)
        const data = new FormData();
        Object.keys(formData).forEach((key) => {
            data.append(key, formData[key]);
        });
        data.append('curriculoPdf', curriculoPdf);

        try {
            const response = await axios.post('http://localhost:5000/api/analyze', data, {
                responseType: 'blob', // Importante para receber o PDF
            });

            // Cria um link para o download do PDF [cite: 55]
            const file = new Blob([response.data], { type: 'application/pdf' });
            const fileURL = URL.createObjectURL(file);

            // Cria um link <a> temporário para iniciar o download
            const link = document.createElement('a');
            link.href = fileURL;
            const fileName = `Relatorio_${formData.nome.replace(/\s/g, '_')}.pdf`;
            link.setAttribute('download', fileName);
            document.body.appendChild(link);
            link.click();

            // Limpa o link
            link.parentNode.removeChild(link);
            URL.revokeObjectURL(fileURL);

        } catch (err) {
            setError('Erro ao gerar o relatório. Tente novamente.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    // Estilização com classes do Tailwind [cite: 33]
    const inputClass = "mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500";
    const labelClass = "block text-sm font-medium text-slate-700";

    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
            <div className="w-full max-w-2xl mx-auto p-8 bg-white shadow-xl rounded-lg">
                <h1 className="text-3xl font-bold text-center text-slate-800 mb-6">
                    Orientador de Carreira Acadêmica
                </h1>
                <p className="text-center text-slate-600 mb-8">
                    Preencha seus dados e anexe o currículo (PDF) do curso desejado.
                </p>

                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="nome" className={labelClass}>Nome Completo</label>
                            <input type="text" name="nome" id="nome" className={inputClass} onChange={handleChange} required />
                        </div>
                        <div>
                            <label htmlFor="idade" className={labelClass}>Idade</label>
                            <input type="number" name="idade" id="idade" className={inputClass} onChange={handleChange} required />
                        </div>
                        <div>
                            <label htmlFor="instituicaoEnsinoMedio" className={labelClass}>Instituição (Ensino Médio)</label>
                            <input type="text" name="instituicaoEnsinoMedio" id="instituicaoEnsinoMedio" className={inputClass} onChange={handleChange} required />
                        </div>
                        <div>
                            <label htmlFor="cursoDesejado" className={labelClass}>Curso de Graduação Desejado</label>
                            <input type="text" name="cursoDesejado" id="cursoDesejado" className={inputClass} onChange={handleChange} required />
                        </div>
                        <div className="md:col-span-2">
                            <label htmlFor="instituicaoGraduacao" className={labelClass}>Nome da Instituição (Graduação)</label>
                            <input type="text" name="instituicaoGraduacao" id="instituicaoGraduacao" className={inputClass} onChange={handleChange} required />
                        </div>

                        <div className="md:col-span-2">
                            <label htmlFor="curriculoPdf" className={labelClass}>
                                PDF do Currículo do Curso (Obrigatórias e Optativas)
                            </label>
                            <input
                                type="file"
                                name="curriculoPdf"
                                id="curriculoPdf"
                                accept="application/pdf"
                                onChange={handleFileChange}
                                required
                                className="block w-full text-sm text-slate-500 mt-1
                  file:mr-4 file:py-2 file:px-4
                  file:rounded-md file:border-0
                  file:text-sm file:font-semibold
                  file:bg-sky-50 file:text-sky-700
                  hover:file:bg-sky-100"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label htmlFor="objetivos" className={labelClass}>
                                Seus Objetivos e Interesses
                            </label>
                            <textarea
                                name="objetivos"
                                id="objetivos"
                                rows="5"
                                className={inputClass}
                                onChange={handleChange}
                                placeholder="Conte sobre suas matérias favoritas, gostos pessoais, objetivos profissionais..."
                                required
                            ></textarea>
                        </div>
                    </div>

                    {error && <p className="text-red-500 text-sm text-center mt-4">{error}</p>}

                    <div className="mt-8">
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-sky-600 text-white py-3 px-4 rounded-md font-semibold
                         hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500
                         disabled:bg-slate-400 disabled:cursor-not-allowed"
                        >
                            {isLoading ? 'Analisando...' : 'Gerar Relatório'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default App;