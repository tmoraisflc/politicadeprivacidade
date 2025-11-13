// Política de Privacidade - JavaScript
// Funcionalidades interativas para melhorar a experiência do usuário

document.addEventListener('DOMContentLoaded', function() {
    initializePage();
});

/**
 * Inicializa todas as funcionalidades da página
 */
function initializePage() {
    setLastUpdateDate();
    initBackToTopButton();
    initSmoothScrolling();
    initSectionHighlighting();
    initAccessibilityFeatures();
    initPrintOptimization();
}

/**
 * Define a data da última atualização
 */
function setLastUpdateDate() {
    const lastUpdateElement = document.getElementById('lastUpdateDate');
    if (lastUpdateElement) {
        // Você pode alterar esta data conforme necessário
        const lastUpdate = new Date('2024-11-13');
        const formattedDate = formatDate(lastUpdate);
        lastUpdateElement.textContent = formattedDate;
    }
}

/**
 * Formata a data no padrão brasileiro
 */
function formatDate(date) {
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        timeZone: 'America/Sao_Paulo'
    };
    return date.toLocaleDateString('pt-BR', options);
}

/**
 * Inicializa o botão "Voltar ao Topo"
 */
function initBackToTopButton() {
    const backToTopButton = document.getElementById('backToTop');
    
    if (backToTopButton) {
        // Mostrar/ocultar botão baseado na posição do scroll
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopButton.classList.add('visible');
            } else {
                backToTopButton.classList.remove('visible');
            }
        });

        // Ação do clique no botão
        backToTopButton.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

/**
 * Inicializa a navegação suave para os links internos
 */
function initSmoothScrolling() {
    const tocLinks = document.querySelectorAll('.table-of-contents a[href^="#"]');
    
    tocLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const headerOffset = 80; // Espaço para evitar que o título fique colado no topo
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Adicionar highlight temporário na seção
                highlightSection(targetSection);
                
                // Atualizar URL sem fazer scroll
                history.pushState(null, null, `#${targetId}`);
            }
        });
    });
}

/**
 * Destaca temporariamente uma seção quando navegada
 */
function highlightSection(section) {
    section.style.background = 'linear-gradient(90deg, #e3f2fd, #ffffff)';
    section.style.transition = 'background 0.5s ease';
    
    setTimeout(() => {
        section.style.background = '';
    }, 2000);
}

/**
 * Inicializa o destaque da seção atual durante o scroll
 */
function initSectionHighlighting() {
    const sections = document.querySelectorAll('section[id]');
    const tocLinks = document.querySelectorAll('.table-of-contents a[href^="#"]');
    
    if (sections.length === 0 || tocLinks.length === 0) return;

    window.addEventListener('scroll', throttle(function() {
        let currentSection = '';
        const scrollPos = window.pageYOffset + 100;

        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top + window.pageYOffset;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        // Atualizar links ativos no índice
        tocLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }, 100));
}

/**
 * Função para throttle (limitar a frequência de execução)
 */
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

/**
 * Inicializa recursos de acessibilidade
 */
function initAccessibilityFeatures() {
    // Navegação por teclado para o botão voltar ao topo
    const backToTopButton = document.getElementById('backToTop');
    if (backToTopButton) {
        backToTopButton.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    }

    // Anunciar mudanças de seção para leitores de tela
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionTitle = entry.target.querySelector('h2');
                if (sectionTitle) {
                    // Criar anúncio para leitores de tela
                    announceForScreenReader(`Seção: ${sectionTitle.textContent}`);
                }
            }
        });
    }, { threshold: 0.5 });

    // Observar todas as seções
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
}

/**
 * Anuncia conteúdo para leitores de tela
 */
function announceForScreenReader(message) {
    const announcement = document.createElement('div');
    announcement.setAttribute('aria-live', 'polite');
    announcement.setAttribute('aria-atomic', 'true');
    announcement.className = 'sr-only';
    announcement.style.position = 'absolute';
    announcement.style.left = '-10000px';
    announcement.style.width = '1px';
    announcement.style.height = '1px';
    announcement.style.overflow = 'hidden';
    
    document.body.appendChild(announcement);
    announcement.textContent = message;
    
    setTimeout(() => {
        document.body.removeChild(announcement);
    }, 1000);
}

/**
 * Otimizações para impressão
 */
function initPrintOptimization() {
    window.addEventListener('beforeprint', function() {
        // Expandir todas as seções se houver conteúdo colapsável
        document.body.classList.add('printing');
    });

    window.addEventListener('afterprint', function() {
        document.body.classList.remove('printing');
    });
}

/**
 * Função utilitária para detectar se o usuário está em dispositivo móvel
 */
function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

/**
 * Função para adicionar animações suaves em dispositivos que suportam
 */
function addAnimationsIfSupported() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (!prefersReducedMotion) {
        // Adicionar animações de entrada para seções
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const animationObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        document.querySelectorAll('section').forEach(section => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(30px)';
            section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            animationObserver.observe(section);
        });
    }
}

// Inicializar animações após o carregamento da página
window.addEventListener('load', addAnimationsIfSupported);

/**
 * Função para copiar link da seção
 */
function copySectionLink(sectionId) {
    const url = `${window.location.origin}${window.location.pathname}#${sectionId}`;
    
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(url).then(() => {
            showNotification('Link copiado para a área de transferência!');
        }).catch(() => {
            fallbackCopyTextToClipboard(url);
        });
    } else {
        fallbackCopyTextToClipboard(url);
    }
}

/**
 * Fallback para copiar texto em navegadores mais antigos
 */
function fallbackCopyTextToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.top = '0';
    textArea.style.left = '0';
    textArea.style.position = 'fixed';
    
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        document.execCommand('copy');
        showNotification('Link copiado para a área de transferência!');
    } catch (err) {
        console.error('Falha ao copiar texto: ', err);
        showNotification('Erro ao copiar link. Tente novamente.');
    }
    
    document.body.removeChild(textArea);
}

/**
 * Exibe notificação temporária
 */
function showNotification(message) {
    // Remove notificação existente se houver
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1001;
        font-size: 14px;
        font-weight: 500;
        opacity: 0;
        transform: translateY(-20px);
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Trigger animation
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateY(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateY(-20px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Adicionar estilos para links ativos no índice
const style = document.createElement('style');
style.textContent = `
    .table-of-contents a.active {
        background-color: #e3f2fd;
        border-left-color: #2196f3;
        font-weight: 500;
    }
`;
document.head.appendChild(style);

console.log('Política de Privacidade - JavaScript carregado com sucesso!');