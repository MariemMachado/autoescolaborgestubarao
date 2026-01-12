<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <title>Auto escola Borges</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <!-- Tailwind CDN -->
    <script src="https://cdn.tailwindcss.com"></script>

    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        primary: '#FACC15',
                        dark: '#0F172A'
                    }
                }
            }
        }
    </script>
</head>

<body class="bg-dark text-slate-200 scroll-smooth">

<!-- HEADER -->
<header class="fixed top-0 left-0 w-full bg-dark/80 backdrop-blur border-b border-white/10 z-50">
    <div class="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <!-- Usando URL direta da imagem hospedada -->
        <a href="index.html" class="flex items-center gap-2">
            <img 
                src="c:\Users\Bruno\Pictures\imagem auto escola broges.jpg" 
                alt="Auto escola Borges" 
                class="h-12 w-auto"
            >
        </a>
        <!-- Adicionado link para matrícula no menu -->
        <nav class="hidden md:flex gap-8 text-slate-300">
            <a href="index.html#home" class="hover:text-primary">Home</a>
            <a href="index.html#sobre" class="hover:text-primary">Sobre</a>
            <a href="index.html#servicos" class="hover:text-primary">Serviços</a>
            <a href="index.html#processo" class="hover:text-primary">Como funciona</a>
            <a href="index.html#contato" class="hover:text-primary">Contato</a>
            <a href="matricula.html" class="text-primary font-bold">Matrícula</a>
        </nav>
    </div>
</header>

<!-- HERO -->
<section id="home" class="pt-44 pb-32 px-6 bg-gradient-to-b from-black to-dark">
    <div class="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">

        <div class="space-y-8">
            <span class="inline-block px-4 py-2 bg-primary/20 text-primary font-bold rounded-full text-sm">
                Mais de 8 anos de experiência
            </span>

            <h2 class="text-5xl lg:text-6xl font-black text-white">
                Sua habilitação começa aqui
            </h2>

            <p class="text-slate-400 max-w-xl">
                Formação de condutores em Tubarão, Sangão e Morro Grande com método moderno e acompanhamento humano.
            </p>

            <a href="https://wa.me/554831920920?text=Ol%C3%A1!%20Gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20os%20planos%20da%20CNH."
               target="_blank"
               class="inline-block px-12 py-5 bg-primary text-black font-black rounded-full hover:scale-105 transition">
                Fazer matrícula pelo WhatsApp
            </a>
        </div>

        <div class="w-full h-[520px] rounded-[3rem] overflow-hidden shadow-2xl border border-white/10">
            <img src="imagens/WhatsApp Image 2026-01-09 at 21.30.11.jpeg"
                 class="w-full h-full object-cover"
                 alt="Auto escola Borges">
        </div>

    </div>
</section>

<!-- SOBRE -->
<section id="sobre" class="py-32 px-6 bg-dark">
    <div class="max-w-5xl mx-auto text-center space-y-8">
        <h2 class="text-4xl font-black text-white">Sobre a Auto escola Borges</h2>
        <p class="text-slate-400 leading-relaxed">
            A Autoescola Borges atua há mais de uma década formando condutores responsáveis,
            oferecendo ensino de qualidade, instrutores capacitados e estrutura moderna.
        </p>
    </div>
</section>

<!-- SERVIÇOS -->
<section id="servicos" class="py-32 px-6 bg-black">
    <div class="max-w-7xl mx-auto text-center space-y-16">
        <h2 class="text-4xl font-black text-white">Nossos Serviços</h2>

        <div class="grid md:grid-cols-4 gap-8">
            <div class="p-8 bg-dark rounded-3xl border border-white/10">
                <h4 class="font-bold text-white">Categoria A</h4>
                <p class="text-slate-400">Habilitação para motocicletas.</p>
            </div>

            <div class="p-8 bg-dark rounded-3xl border border-white/10">
                <h4 class="font-bold text-white">Categoria B</h4>
                <p class="text-slate-400">Habilitação para automóveis.</p>
            </div>

            <div class="p-8 bg-dark rounded-3xl border border-white/10">
                <h4 class="font-bold text-white">Adição de Categoria</h4>
                <p class="text-slate-400">Amplie sua CNH.</p>
            </div>

            <div class="p-8 bg-dark rounded-3xl border border-white/10">
                <h4 class="font-bold text-white">Renovação CNH</h4>
                <p class="text-slate-400">Processo rápido e simples.</p>
            </div>
        </div>
    </div>
</section>

<!-- PROCESSO -->
<section id="processo" class="py-32 px-6 bg-dark">
    <div class="max-w-6xl mx-auto space-y-16">

        <div class="text-center space-y-4">
            <h2 class="text-4xl font-black text-white">
                Seu caminho até a habilitação
            </h2>
            <p class="text-slate-400 max-w-2xl mx-auto">
                Um processo simples, transparente e acompanhado de perto pela nossa equipe,
                para você se sentir seguro do início ao fim.
            </p>
        </div>

        <div class="grid md:grid-cols-2 gap-10">

            <div class="p-10 bg-black/40 rounded-3xl border border-white/10">
                <h3 class="text-xl font-bold text-primary mb-3">
                    Matrícula e orientação inicial
                </h3>
                <p class="text-slate-400 leading-relaxed">
                    Após a matrícula, explicamos cada etapa do processo,
                    orientamos sobre documentação e exames,
                    garantindo tranquilidade desde o primeiro contato.
                </p>
            </div>

            <div class="p-10 bg-black/40 rounded-3xl border border-white/10">
                <h3 class="text-xl font-bold text-primary mb-3">
                    Exames obrigatórios
                </h3>
                <p class="text-slate-400 leading-relaxed">
                    Auxiliamos no agendamento dos exames médicos e psicológicos,
                    tornando essa etapa rápida e sem complicações.
                </p>
            </div>

            <div class="p-10 bg-black/40 rounded-3xl border border-white/10">
                <h3 class="text-xl font-bold text-primary mb-3">
                    Aulas teóricas (presencial e EAD)
                </h3>
                <p class="text-slate-400 leading-relaxed">
                    Conteúdo claro, professores qualificados e opção de aulas online,
                    permitindo que você estude no seu ritmo.
                </p>
            </div>

            <div class="p-10 bg-black/40 rounded-3xl border border-white/10">
                <h3 class="text-xl font-bold text-primary mb-3">
                    Aulas práticas com acompanhamento
                </h3>
                <p class="text-slate-400 leading-relaxed">
                    Treinamento prático focado na confiança, segurança e preparo total
                    para o exame final.
                </p>
            </div>

        </div>

        <div class="text-center pt-8">
            <a href="https://wa.me/554831920920?text=Ol%C3%A1!%20Gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20os%20planos%20da%20CNH."
               target="_blank"
               class="inline-block px-12 py-5 bg-primary text-black font-black rounded-full hover:scale-105 transition">
                Iniciar matrícula pelo WhatsApp
            </a>
        </div>

    </div>
</section>

<!-- Seção de contato simplificada - removidos cards extras, layout mais limpo -->
<section id="contato" class="py-32 px-6 bg-gradient-to-b from-dark to-black">
    <div class="max-w-4xl mx-auto space-y-12">

        <!-- Título -->
        <div class="text-center space-y-4">
            <h2 class="text-4xl lg:text-5xl font-black text-white">
                Entre em contato
            </h2>
            <p class="text-slate-400">
                Estamos prontos para te atender.
            </p>
        </div>

        <!-- Informações principais em linha -->
        <div class="flex flex-wrap justify-center gap-8 text-center">
            <div>
                <p class="text-slate-400 text-sm mb-1">WhatsApp</p>
                <a href="https://wa.me/554831920920?text=Ol%C3%A1!%20Gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20os%20planos%20da%20CNH." target="_blank" class="text-xl font-bold text-white hover:text-primary transition">(48) 3192-0920</a>
            </div>
            <div class="hidden sm:block w-px bg-white/20"></div>
            <div>
                <p class="text-slate-400 text-sm mb-1">Telefone</p>
                <a href="tel:+554831920920" class="text-xl font-bold text-white hover:text-primary transition">(48) 3192-0920</a>
            </div>
            <div class="hidden sm:block w-px bg-white/20"></div>
            <div>
                <p class="text-slate-400 text-sm mb-1">Endereço</p>
                <p class="text-xl font-bold text-white">Tubarão - SC</p>
            </div>
        </div>

        <!-- Horário simples -->
        <div class="text-center text-slate-400">
            <p>Seg - Sex: <span class="text-white">08:00 - 18:00</span> | Sáb: <span class="text-white">08:00 - 12:00</span></p>
        </div>

        <!-- Mapa -->
        <div class="w-full h-[300px] rounded-2xl overflow-hidden border border-white/10">
            <iframe 
                src="https://www.google.com/maps/place/AUTOESCOLA+BORGES+TUBAR%C3%83O/@-28.4908697,-49.0106057,17z/data=!4m16!1m9!3m8!1s0x95214311b6ac77cd:0x70636bd10d4cebf7!2sAUTOESCOLA+BORGES+TUBAR%C3%83O!8m2!3d-28.4908744!4d-49.0080308!9m1!1b1!16s%2Fg%2F11nxcnxts8!3m5!1s0x95214311b6ac77cd:0x70636bd10d4cebf7!8m2!3d-28.4908744!4d-49.0080308!16s%2Fg%2F11nxcnxts8?entry=ttu&g_ep=EgoyMDI2MDExMS4wIKXMDSoASAFQAw%3D%3D"
                width="100%" 
                height="100%" 
                style="border:0; filter: grayscale(100%) invert(92%) contrast(83%);" 
                allowfullscreen="" 
                loading="lazy" 
                referrerpolicy="no-referrer-when-downgrade">
            </iframe>
        </div>

        <!-- CTA único -->
        <div class="text-center">
            <a href="https://wa.me/554831920920?text=Ol%C3%A1!%20Gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20os%20planos%20da%20CNH."
               target="_blank"
               class="inline-block px-12 py-5 bg-primary text-black font-black rounded-full hover:scale-105 transition">
                Falar no WhatsApp
            </a>
        </div>

    </div>
</section>

<!-- FOOTER -->
<footer class="py-8 text-center text-sm text-slate-500 bg-black border-t border-white/10">
    © 2026 Autoescola Borges • Todos os direitos reservados
</footer>

</body>
</html>
