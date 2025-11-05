/*
 * Script principal do site Aethel
 * 1. Menu Overlay (Estilo RR)
 * 2. Animações de "Reveal" (Intersection Observer)
 * 3. Cursor Customizado (Estilo RR)
 * 4. Showroom de Produtos (Hover Interativo)
 * 5. Validação de Formulário e "Toast"
 *
 * Créditos: V. Floriano
 */
document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. CÓDIGO DO MENU OVERLAY (Estilo RR) ---
    const menuBtn = document.getElementById('menu-btn');
    const menuOverlay = document.getElementById('menu-overlay');

    if (menuBtn && menuOverlay) { 
        menuBtn.addEventListener('click', () => {
            menuOverlay.classList.toggle('ativo');
            menuBtn.classList.toggle('ativo');
        });

        document.querySelectorAll('.menu-nav a').forEach(link => {
            link.addEventListener('click', () => {
                if (menuOverlay.classList.contains('ativo')) {
                    menuOverlay.classList.remove('ativo');
                    menuBtn.classList.remove('ativo');
                }
            });
        });
    }

    // --- 2. CÓDIGO DE ANIMAÇÃO DE "REVEAL" (Intersection Observer) ---
    const elementosAnimados = document.querySelectorAll('[data-animate]');
    if (elementosAnimados.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const animationType = entry.target.dataset.animate;
                    entry.target.classList.add(animationType); 
                    entry.target.classList.add('visible'); 
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.2 // A animação começa quando 20% do item está visível
        });

        elementosAnimados.forEach(el => {
            observer.observe(el);
        });
    }
    
    // --- 3. CÓDIGO DO CURSOR CUSTOMIZADO (Estilo RR) ---
    const cursor = document.getElementById('cursor');
    if (cursor) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });

        const elementosHover = document.querySelectorAll('a, .btn, .menu-btn, .product-link');
        elementosHover.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('hover-grow');
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('hover-grow');
            });
        });

        /*
         * ANALISTA: CORREÇÃO DA COR DO CURSOR
         * Adiciona/Remove '.cursor-dark' ao entrar/sair de seções claras
        */
        const secoesClaras = document.querySelectorAll('.secao-clara, body:not(.body-preto)');
        secoesClaras.forEach(secao => {
            secao.addEventListener('mouseenter', () => {
                cursor.classList.add('cursor-dark');
            });
            secao.addEventListener('mouseleave', () => {
                cursor.classList.remove('cursor-dark');
            });
        });
    }

    // --- 4. CÓDIGO DO SHOWROOM DE PRODUTOS (Página products.html) ---
    const linksProduto = document.querySelectorAll('.product-link');
    const imagemProduto = document.getElementById('product-image');
    const tituloProduto = document.getElementById('product-title');
    const descProduto = document.getElementById('product-description');

    if (linksProduto.length > 0 && imagemProduto) {
        
        // Define o primeiro link como ativo
        linksProduto[0].classList.add('ativo');
        imagemProduto.classList.add('visivel');

        linksProduto.forEach(link => {
            link.addEventListener('mouseenter', function() {
                if (this.classList.contains('ativo')) return;

                linksProduto.forEach(l => l.classList.remove('ativo'));
                this.classList.add('ativo');

                const novaImagem = this.dataset.image;
                const novoTitulo = this.dataset.title;
                const novaDesc = this.dataset.desc;

                imagemProduto.classList.remove('visivel');
                
                setTimeout(() => {
                    imagemProduto.src = novaImagem;
                    tituloProduto.innerText = novoTitulo;
                    descProduto.innerText = novaDesc;
                    imagemProduto.classList.add('visivel');
                }, 500); 

            });
        });
    }

    // --- 5. CÓDIGO DO FORMULÁRIO DE CONTATO (Página index.html) ---
    const form = document.getElementById('form-contato');
    const toast = document.getElementById('toast-notificacao');

    if (form && toast) {
        form.addEventListener('submit', function(event) {
            event.preventDefault(); 
            
            if (validarFormulario()) {
                mostrarToast("Mensagem enviada com sucesso! Entraremos em contato em breve.", "sucesso");
                this.reset(); 
            } else {
                mostrarToast("Por favor, corrija os campos destacados.", "erro");
            }
        });
    }

    function validarFormulario() {
        let isValido = true;
        document.querySelectorAll('.campo-invalido').forEach(el => el.classList.remove('campo-invalido'));

        const nome = document.getElementById('nome');
        const email = document.getElementById('email');
        const telefone = document.getElementById('telefone');
        const mensagem = document.getElementById('mensagem');

        if (nome.value.trim().length < 2) {
            isValido = false;
            nome.classList.add('campo-invalido');
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!emailRegex.test(email.value)) {
            isValido = false;
            email.classList.add('campo-invalido');
        }

        const telefoneLimpo = telefone.value.replace(/[\s()-]/g, '');
        if (telefoneLimpo.length < 10 || !/^\d+$/.test(telefoneLimpo)) {
            isValido = false;
            telefone.classList.add('campo-invalido');
        }

        if (mensagem.value.trim().length < 10) {
            isValido = false;
            mensagem.classList.add('campo-invalido');
        }
        
        return isValido;
    }

    let toastTimer;
    function mostrarToast(mensagem, tipo = 'sucesso') {
        clearTimeout(toastTimer);
        toast.innerText = mensagem;
        toast.className = 'toast-visivel'; 

        if (tipo === 'erro') {
            toast.classList.add('toast-erro');
        } else {
            toast.classList.remove('toast-erro');
        }

        toastTimer = setTimeout(() => {
            toast.className = 'toast-escondido';
        }, 3000);
    }

});