// Aditya Pitale - Portfolio UI Logic

document.addEventListener("DOMContentLoaded", () => {
    // 1. Initialize Lucide Icons
    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }

    // 2. Load Content from data.js
    if (typeof portfolioData !== "undefined") {
        renderPortfolioContent(portfolioData);
    } else {
        console.error("portfolioData is not defined. Ensure data.js is loaded before script.js.");
    }

    // 3. Mobile Navigation Toggle
    setupMobileNav();

    // 4. Scroll Reveal Animations (Intersection Observer)
    setupScrollReveals();

    // 5. Terminal Logs Simulator
    simulateTerminalLogs();

    // 6. Form Validation & Handshake Mock
    setupContactForm();

    // 7. Clipboard Copy Functions
    setupClipboardCopy();

    // 8. Setup Certificate Lightbox Popup
    setupCertificateLightbox();

    // 9. Setup Load More Toggles
    setupLoadMoreTriggers();
});

// --- Dynamic Content Renderers ---
function renderPortfolioContent(data) {
    // Profile updates
    document.title = `${data.profile.name} | Cybersecurity Specialist Portfolio`;
    
    const typingName = document.getElementById("typingName");
    if (typingName) {
        typingName.textContent = data.profile.name;
        typingName.setAttribute("data-text", data.profile.name);
    }
    
    const heroTagline = document.getElementById("heroTagline");
    if (heroTagline) heroTagline.textContent = data.profile.tagline;

    // Update Links & CTAs
    const resumeCTA = document.getElementById("resumeCTA");
    if (resumeCTA) resumeCTA.setAttribute("href", data.profile.resumeUrl);

    const githubLink = document.getElementById("githubLink");
    const footerGithub = document.getElementById("footerGithub");
    if (githubLink) githubLink.setAttribute("href", data.profile.github);
    if (footerGithub) footerGithub.setAttribute("href", data.profile.github);

    const linkedinLink = document.getElementById("linkedinLink");
    const footerLinkedin = document.getElementById("footerLinkedin");
    if (linkedinLink) linkedinLink.setAttribute("href", data.profile.linkedin);
    if (footerLinkedin) footerLinkedin.setAttribute("href", data.profile.linkedin);

    // Render Skills Dashboard
    renderSkills(data.skills);

    // Render Projects Grid
    renderProjects(data.projects);

    // Render Certifications
    renderCertifications(data.certifications);

    // Render Experience Timeline
    renderExperience(data.experience);

    // Render Summits & Visits
    renderVisits(data.events);

    // Update Stats Dashboard numbers dynamically
    const statProjects = document.getElementById("statProjects");
    if (statProjects && data.projects) {
        statProjects.textContent = String(data.projects.length).padStart(2, '0');
    }
    
    const statCertifications = document.getElementById("statCertifications");
    if (statCertifications && data.certifications) {
        statCertifications.textContent = String(data.certifications.length).padStart(2, '0');
    }
    
    // Sum the length of tools/technologies items (categories excluding "Core Concepts" and "Core Foundations")
    const statTools = document.getElementById("statTools");
    if (statTools && data.skills) {
        let toolCount = 0;
        data.skills.forEach(cat => {
            if (cat.category !== "Core Concepts" && cat.category !== "Core Foundations") {
                toolCount += cat.items.length;
            }
        });
        statTools.textContent = `${toolCount}+`;
    }
    
    // Count items under "Core Concepts" or "Core Foundations"
    const statCompetencies = document.getElementById("statCompetencies");
    if (statCompetencies && data.skills) {
        const concepts = data.skills.find(cat => cat.category === "Core Concepts" || cat.category === "Core Foundations");
        if (concepts) {
            statCompetencies.textContent = String(concepts.items.length).padStart(2, '0');
        }
    }
}

function renderSkills(skills) {
    const dashboard = document.getElementById("skillsDashboard");
    if (!dashboard) return;
    
    dashboard.innerHTML = "";
    
    skills.forEach((cat, idx) => {
        const card = document.createElement("div");
        card.className = "skill-category-card reveal";
        card.style.transitionDelay = `${idx * 0.05}s`;
        
        // Setup icons mapping
        let iconName = "code";
        if (cat.icon) iconName = cat.icon;
        
        card.innerHTML = `
            <div class="card-glow"></div>
            <div class="skill-card-header">
                <i data-lucide="${iconName}"></i>
                <h3>${cat.category}</h3>
            </div>
            <ul class="skill-list">
                ${cat.items.map(item => `
                    <li class="skill-item">
                        <span class="skill-bullet-indicator"></span>
                        <span class="skill-name">${item}</span>
                    </li>
                `).join('')}
            </ul>
        `;
        
        dashboard.appendChild(card);
    });
    
    // Re-trigger lucide for injected icons
    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }
}

let showAllProjects = false;

function renderProjects(projects) {
    const grid = document.getElementById("projectsGrid");
    const loadMoreContainer = document.getElementById("projectsLoadMoreContainer");
    const loadMoreBtn = document.getElementById("btnProjectsLoadMore");
    if (!grid) return;
    
    grid.innerHTML = "";
    
    // Determine visibility limits (default 6)
    const limit = 6;
    const hasMore = projects.length > limit;
    const visibleProjects = showAllProjects ? projects : projects.slice(0, limit);
    
    visibleProjects.forEach((proj, idx) => {
        const card = document.createElement("div");
        card.className = "project-card reveal active"; // Force active reveal for dynamically shown items
        card.style.transitionDelay = `${idx * 0.05}s`;
        
        // Badging
        const badgeText = proj.domainLabel || (proj.highlight ? "// CRITICAL_DEV" : "// APPSEC");
        const badgeClass = proj.highlight ? "project-highlight-badge" : "project-tag";
        const badge = `<span class="${badgeClass}">${badgeText}</span>`;
            
        // Github/Demo/Video buttons
        let actionsHtml = "";
        if (proj.githubLink) {
            actionsHtml += `
                <a href="${proj.githubLink}" class="project-link-btn" target="_blank" rel="noopener noreferrer" title="View Source Code">
                    <i data-lucide="github"></i>
                </a>
            `;
        }
        if (proj.demoLink) {
            actionsHtml += `
                <a href="${proj.demoLink}" class="project-link-btn" target="_blank" rel="noopener noreferrer" title="Live Deployment">
                    <i data-lucide="external-link"></i>
                </a>
            `;
        }
        if (proj.videoLink) {
            actionsHtml += `
                <a href="${proj.videoLink}" class="project-link-btn" target="_blank" rel="noopener noreferrer" title="Watch Demo Video">
                    <i data-lucide="video"></i>
                </a>
            `;
        }
        
        card.innerHTML = `
            <div class="card-glow"></div>
            <div class="project-card-header">
                ${badge}
                <div class="project-icons-wrap">
                    ${actionsHtml}
                </div>
            </div>
            <div class="project-card-body">
                <h3 class="project-title">${proj.title}</h3>
                <div class="project-subtitle">${proj.subtitle}</div>
                <p class="project-desc">${proj.description}</p>
            </div>
            <div class="project-tech-list">
                ${proj.techStack.map(tech => `<span class="tech-badge">${tech}</span>`).join('')}
            </div>
        `;
        
        grid.appendChild(card);
    });
    
    // Manage Load More button states
    if (loadMoreContainer && loadMoreBtn) {
        if (hasMore) {
            loadMoreContainer.style.display = "flex";
            if (showAllProjects) {
                loadMoreBtn.querySelector("span").textContent = "Show Less";
                loadMoreBtn.classList.add("expanded");
                const icon = loadMoreBtn.querySelector("i");
                if (icon) icon.setAttribute("data-lucide", "chevron-up");
            } else {
                loadMoreBtn.querySelector("span").textContent = "Show More Projects";
                loadMoreBtn.classList.remove("expanded");
                const icon = loadMoreBtn.querySelector("i");
                if (icon) icon.setAttribute("data-lucide", "chevron-down");
            }
        } else {
            loadMoreContainer.style.display = "none";
        }
    }
    
    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }
}

let showAllCerts = false;

function renderCertifications(certs) {
    const gallery = document.getElementById("certificationsGallery");
    const loadMoreContainer = document.getElementById("certsLoadMoreContainer");
    const loadMoreBtn = document.getElementById("btnCertsLoadMore");
    if (!gallery) return;
    
    gallery.innerHTML = "";
    
    // Determine visibility limits (default 4)
    const limit = 4;
    const hasMore = certs.length > limit;
    const visibleCerts = showAllCerts ? certs : certs.slice(0, limit);
    
    visibleCerts.forEach((cert, idx) => {
        const card = document.createElement("div");
        card.className = "cert-card reveal active"; // Force active reveal for dynamically shown items
        card.style.transitionDelay = `${idx * 0.05}s`;
        
        // Define card structure
        // Since image files are drop-in, we useonerror handler to load a gorgeous neon badge placeholder instead of a broken image
        card.innerHTML = `
            <div class="card-glow"></div>
            <div class="cert-img-container">
                <img src="${cert.image}" alt="${cert.title} Certificate" class="cert-img" 
                     onerror="fallbackCertBadge(this, '${cert.title}', '${cert.issuer}')">
            </div>
            <div class="cert-body">
                <span class="cert-issuer">${cert.issuer}</span>
                <h3 class="cert-title">${cert.title}</h3>
                <div class="cert-actions">
                    <a href="${cert.image}" target="_blank" rel="noopener noreferrer" class="btn-cert-view">
                        <i data-lucide="eye"></i>
                        <span>View Certificate</span>
                    </a>
                </div>
            </div>
        `;
        
        gallery.appendChild(card);
    });
    
    // Manage Load More button states
    if (loadMoreContainer && loadMoreBtn) {
        if (hasMore) {
            loadMoreContainer.style.display = "flex";
            if (showAllCerts) {
                loadMoreBtn.querySelector("span").textContent = "Show Less";
                loadMoreBtn.classList.add("expanded");
                const icon = loadMoreBtn.querySelector("i");
                if (icon) icon.setAttribute("data-lucide", "chevron-up");
            } else {
                loadMoreBtn.querySelector("span").textContent = "Show More Credentials";
                loadMoreBtn.classList.remove("expanded");
                const icon = loadMoreBtn.querySelector("i");
                if (icon) icon.setAttribute("data-lucide", "chevron-down");
            }
        } else {
            loadMoreContainer.style.display = "none";
        }
    }
    
    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }
}

// Fallback logic to render beautiful SVG/HTML representations if cert images aren't present
function fallbackCertBadge(imgElement, title, issuer) {
    const parent = imgElement.parentElement;
    if (!parent) return;
    
    // Replace the img tag with a custom cyber badge fallback
    parent.innerHTML = `
        <div class="cert-placeholder-fallback">
            <i data-lucide="shield"></i>
            <div class="cert-placeholder-title">${title}</div>
            <div class="cert-placeholder-issuer">${issuer}</div>
        </div>
    `;
    
    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }
}

function renderExperience(exp) {
    const timeline = document.getElementById("experienceTimeline");
    if (!timeline) return;
    
    timeline.innerHTML = "";
    
    exp.forEach((item, idx) => {
        const tItem = document.createElement("div");
        tItem.className = "timeline-item reveal";
        tItem.style.transitionDelay = `${idx * 0.1}s`;
        
        tItem.innerHTML = `
            <div class="timeline-marker"></div>
            <div class="timeline-card">
                <div class="card-glow"></div>
                <div class="timeline-header-wrap">
                    <div class="timeline-role-org">
                        <h3 class="timeline-role">${item.role}</h3>
                        <span class="timeline-org">${item.organization}</span>
                    </div>
                    <div class="timeline-meta">
                        <span class="timeline-period">${item.period}</span>
                        <span class="timeline-type-badge">${item.type}</span>
                    </div>
                </div>
                <ul class="timeline-bullets">
                    ${item.bullets.map(bullet => `
                        <li class="timeline-bullet">
                            <i data-lucide="chevron-right"></i>
                            <span>${bullet}</span>
                        </li>
                    `).join('')}
                </ul>
            </div>
        `;
        
        timeline.appendChild(tItem);
    });
    
    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }
}

function renderVisits(events) {
    const grid = document.getElementById("visitsGrid");
    if (!grid) return;
    
    grid.innerHTML = "";
    
    if (!events || events.length === 0) {
        grid.innerHTML = `<div class="loading-placeholder">No visits recorded.</div>`;
        return;
    }
    
    events.forEach((event, idx) => {
        const card = document.createElement("div");
        card.className = "visit-card reveal";
        card.style.transitionDelay = `${idx * 0.1}s`;
        
        card.innerHTML = `
            <div class="card-glow"></div>
            <div class="visit-img-container">
                <img src="${event.image}" alt="${event.title}" class="visit-img" onerror="this.src='assets/images/cert_cyberwarlab.svg'">
            </div>
            <div class="visit-body">
                <div class="visit-meta">
                    <span class="visit-date">// ${event.date}</span>
                    <span class="visit-host">// ${event.host}</span>
                </div>
                <h3 class="visit-title">${event.title}</h3>
                <p class="visit-desc">${event.description}</p>
            </div>
        `;
        
        grid.appendChild(card);
    });
    
    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }
}

// --- Mobile Navigation Overlay ---
function setupMobileNav() {
    const menuToggle = document.getElementById("menuToggle");
    const mobileNav = document.getElementById("mobileNav");
    const mobileLinks = document.querySelectorAll(".mobile-link");

    if (!menuToggle || !mobileNav) return;

    const toggleMenu = () => {
        const isActive = mobileNav.classList.toggle("active");
        
        // Update menu icon
        const icon = menuToggle.querySelector("i");
        if (icon) {
            if (isActive) {
                icon.setAttribute("data-lucide", "x");
            } else {
                icon.setAttribute("data-lucide", "menu");
            }
            if (typeof lucide !== "undefined") lucide.createIcons();
        }
    };

    menuToggle.addEventListener("click", toggleMenu);

    mobileLinks.forEach(link => {
        link.addEventListener("click", () => {
            mobileNav.classList.remove("active");
            const icon = menuToggle.querySelector("i");
            if (icon) {
                icon.setAttribute("data-lucide", "menu");
                if (typeof lucide !== "undefined") lucide.createIcons();
            }
        });
    });
}

// --- Scroll Reveal Animations ---
function setupScrollReveals() {
    const revealElements = document.querySelectorAll(".reveal");
    
    if (revealElements.length === 0) return;

    const observerOptions = {
        root: null,
        threshold: 0.1, // Trigger when 10% of element is in view
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target); // Stop observing once animated
            }
        });
    }, observerOptions);

    // Initial observe check
    revealElements.forEach(el => revealObserver.observe(el));
    
    // Add dynamic reveal observers to newly created elements as well
    const observeNewElements = () => {
        const newReveals = document.querySelectorAll(".reveal:not(.active)");
        newReveals.forEach(el => revealObserver.observe(el));
    };
    
    // Set a tiny timeout to capture dynamic renders
    setTimeout(observeNewElements, 300);
}

// --- Terminal Logs Simulation ---
function simulateTerminalLogs() {
    const terminal = document.getElementById("terminalLog");
    if (!terminal) return;

    const additionalLogs = [
        "Analyzing MIT ADT secure portal firewall logs...",
        "STATUS: Detected 0 anomalies in routing configurations.",
        "Retrieving public GPG authentication vectors...",
        "Success. Key ID: 0x9422633829 loaded in operational buffer.",
        "Initiating Nmap security scan on port 80/443... Report: Filtered.",
        "Verifying file system integrity checks (tripwire matches: 100%).",
        "Listening for SOC handshake requests..."
    ];

    let logIndex = 0;

    const appendLog = () => {
        if (logIndex >= additionalLogs.length) {
            logIndex = 0; // Loop logs
        }
        
        // Create timestamp
        const now = new Date();
        const hrs = String(now.getHours()).padStart(2, '0');
        const mins = String(now.getMinutes()).padStart(2, '0');
        const secs = String(now.getSeconds()).padStart(2, '0');
        const timestamp = `[${hrs}:${mins}:${secs}]`;
        
        // Find cursor line
        const cursorLine = terminal.querySelector(".cursor-line");
        const logLine = document.createElement("div");
        logLine.className = "log-line";
        
        // Color tags
        let logText = additionalLogs[logIndex];
        if (logText.includes("STATUS:") || logText.includes("Success.")) {
            logLine.classList.add("text-success");
        } else if (logText.includes("Anomaly") || logText.includes("alert")) {
            logLine.classList.add("text-warning");
        } else {
            logLine.classList.add("text-muted");
        }
        
        logLine.textContent = `${timestamp} ${logText}`;
        
        // Insert before cursor line
        if (cursorLine) {
            terminal.insertBefore(logLine, cursorLine);
        } else {
            terminal.appendChild(logLine);
        }
        
        // Scroll to bottom
        terminal.scrollTop = terminal.scrollHeight;
        logIndex++;
        
        // Schedule next log (randomized delay between 4 to 8 seconds)
        setTimeout(appendLog, Math.random() * 4000 + 4000);
    };

    // Start logs loop after 3 seconds
    setTimeout(appendLog, 3000);
}

// --- Contact Form Handling & Validation ---
function setupContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const nameInput = document.getElementById("formName");
    const emailInput = document.getElementById("formEmail");
    const messageInput = document.getElementById("formMessage");
    const submitBtn = document.getElementById("submitBtn");
    const formAlert = document.getElementById("formAlert");

    // Real-time Validation Triggers
    const validateField = (input, validatorFn, errorElementId) => {
        const wrapper = input.parentElement;
        const errorEl = document.getElementById(errorElementId);
        const isValid = validatorFn(input.value.trim());

        if (input.value.trim() === "") {
            // Unset states if completely empty and not submitted yet
            wrapper.classList.remove("is-valid", "is-invalid");
            if (errorEl) errorEl.style.display = "none";
            return false;
        }

        if (isValid) {
            wrapper.classList.remove("is-invalid");
            wrapper.classList.add("is-valid");
            if (errorEl) errorEl.style.display = "none";
            return true;
        } else {
            wrapper.classList.remove("is-valid");
            wrapper.classList.add("is-invalid");
            if (errorEl) errorEl.style.display = "block";
            return false;
        }
    };

    // Validators
    const nameValidator = (val) => val.length >= 2;
    const emailValidator = (val) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(val);
    };
    const messageValidator = (val) => val.length >= 3;

    // Attach listeners
    if (nameInput) {
        nameInput.addEventListener("input", () => validateField(nameInput, nameValidator, "nameError"));
    }
    if (emailInput) {
        emailInput.addEventListener("input", () => validateField(emailInput, emailValidator, "emailError"));
    }
    if (messageInput) {
        messageInput.addEventListener("input", () => validateField(messageInput, messageValidator, "messageError"));
    }

    // Submit handler
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        // Validate all fields
        const isNameValid = validateField(nameInput, nameValidator, "nameError");
        const isEmailValid = validateField(emailInput, emailValidator, "emailError");
        const isMessageValid = validateField(messageInput, messageValidator, "messageError");

        if (!isNameValid || !isEmailValid || !isMessageValid) {
            // Set error states on fields explicitly if they were empty
            if (!isNameValid) nameInput.parentElement.classList.add("is-invalid");
            if (!isEmailValid) emailInput.parentElement.classList.add("is-invalid");
            if (!isMessageValid) messageInput.parentElement.classList.add("is-invalid");
            
            formAlert.className = "form-alert alert-error";
            formAlert.textContent = "Transmission blocked: Integrity checks failed. Please fill in all required fields.";
            return;
        }

        // Check for Web3Forms Key
        const accessKey = (typeof portfolioData !== "undefined" && portfolioData.profile) 
            ? portfolioData.profile.web3FormsKey 
            : "";
            
        if (!accessKey || accessKey === "YOUR_ACCESS_KEY_HERE" || accessKey.trim() === "") {
            formAlert.className = "form-alert alert-error";
            formAlert.textContent = "Transmission blocked: Web3Forms access key not configured. Please get your free key from web3forms.com and paste it inside data.js (profile.web3FormsKey).";
            return;
        }

        // Prepare data payload for Web3Forms
        const formData = new FormData(form);
        formData.append("access_key", accessKey.trim());
        formData.append("subject", `New Handshake Request from Portfolio: ${nameInput.value.trim()}`);
        formData.append("from_name", "Portfolio Sec-Ops Alert");

        // Transmission Execution
        submitBtn.disabled = true;
        const originalBtnText = submitBtn.querySelector("span").textContent;
        const btnIcon = submitBtn.querySelector("i");
        
        submitBtn.querySelector("span").textContent = "Establishing Secure Link...";
        if (btnIcon) btnIcon.setAttribute("data-lucide", "loader-2");
        if (typeof lucide !== "undefined") lucide.createIcons();

        setTimeout(() => {
            submitBtn.querySelector("span").textContent = "Transmitting Encrypted Payload...";
            
            fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            })
            .then(async (response) => {
                const resData = await response.json();
                if (response.status === 200 || resData.success) {
                    submitBtn.querySelector("span").textContent = "Handshake Terminated (Success)";
                    if (btnIcon) btnIcon.setAttribute("data-lucide", "check");
                    if (typeof lucide !== "undefined") lucide.createIcons();

                    formAlert.className = "form-alert alert-success";
                    formAlert.textContent = `Handshake established successfully! Secure transmission received. Aditya will reach back shortly.`;

                    // Reset form fields
                    form.reset();
                    document.querySelectorAll(".input-wrapper").forEach(wrap => {
                        wrap.classList.remove("is-valid", "is-invalid");
                    });
                } else {
                    throw new Error(resData.message || "Endpoint error during transmission.");
                }
            })
            .catch((error) => {
                console.error("Web3Forms transmission error:", error);
                submitBtn.querySelector("span").textContent = "Transmission Failed";
                if (btnIcon) btnIcon.setAttribute("data-lucide", "shield-alert");
                if (typeof lucide !== "undefined") lucide.createIcons();

                formAlert.className = "form-alert alert-error";
                formAlert.textContent = `Transmission failed: ${error.message || "Verify your connection or access key settings."}`;
            })
            .finally(() => {
                // Re-enable button after cooldown
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.querySelector("span").textContent = originalBtnText;
                    if (btnIcon) btnIcon.setAttribute("data-lucide", "send");
                    if (typeof lucide !== "undefined") lucide.createIcons();
                    formAlert.style.display = "none";
                }, 5000);
            });
        }, 1200);
    });
}

// --- Clipboard Utility & Toast ---
function setupClipboardCopy() {
    const copyEmail = document.getElementById("copyEmail");
    const copyPhone = document.getElementById("copyPhone");
    const toast = document.getElementById("clipboardToast");
    const toastMessage = document.getElementById("toastMessage");

    if (!toast || !toastMessage) return;

    let toastTimeout;

    const triggerToast = (msg) => {
        toastMessage.textContent = msg;
        toast.classList.add("active");
        
        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
            toast.classList.remove("active");
        }, 3000);
    };

    const copyTextToClipboard = (text, successMsg) => {
        navigator.clipboard.writeText(text).then(() => {
            triggerToast(successMsg);
        }).catch(err => {
            console.error("Failed to copy text: ", err);
            // Fallback for older browsers
            const textArea = document.createElement("textarea");
            textArea.value = text;
            document.body.appendChild(textArea);
            textArea.select();
            try {
                document.execCommand("copy");
                triggerToast(successMsg);
            } catch (copyErr) {
                triggerToast("Copy failed. Please manually select the text.");
            }
            document.body.removeChild(textArea);
        });
    };

    if (copyEmail) {
        copyEmail.addEventListener("click", () => {
            const email = copyEmail.querySelector(".link-value").textContent;
            copyTextToClipboard(email, "Copied email address to clipboard!");
        });
    }

    if (copyPhone) {
        copyPhone.addEventListener("click", () => {
            const phone = copyPhone.querySelector(".link-value").textContent;
            copyTextToClipboard(phone, "Copied phone number to clipboard!");
        });
    }
}

// --- Certificate Lightbox Popup ---
function setupCertificateLightbox() {
    const modal = document.getElementById("certModal");
    const modalImg = document.getElementById("certModalImg");
    const modalTitle = document.getElementById("certModalTitle");
    const modalIssuer = document.getElementById("certModalIssuer");
    const closeBtn = document.getElementById("certModalClose");

    if (!modal || !modalImg || !closeBtn) return;

    // Delegate click events on certifications gallery
    const gallery = document.getElementById("certificationsGallery");
    if (gallery) {
        gallery.addEventListener("click", (e) => {
            const viewBtn = e.target.closest(".btn-cert-view");
            if (viewBtn) {
                e.preventDefault();
                const certSrc = viewBtn.getAttribute("href");
                const card = viewBtn.closest(".cert-card");
                
                if (card) {
                    const title = card.querySelector(".cert-title").textContent;
                    const issuer = card.querySelector(".cert-issuer").textContent;
                    
                    modalTitle.textContent = title;
                    modalIssuer.textContent = issuer;
                    modalImg.src = certSrc;
                    
                    modal.classList.add("active");
                    document.body.style.overflow = "hidden"; // Disable scroll
                }
            }
        });
    }

    const closeModal = () => {
        modal.classList.remove("active");
        document.body.style.overflow = ""; // Enable scroll
        setTimeout(() => {
            modalImg.src = "";
        }, 300);
    };

    closeBtn.addEventListener("click", closeModal);
    
    // Close on overlay click
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close on Escape key
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("active")) {
            closeModal();
        }
    });
}

// --- Setup Load More Click Handlers ---
function setupLoadMoreTriggers() {
    const btnProjects = document.getElementById("btnProjectsLoadMore");
    const btnCerts = document.getElementById("btnCertsLoadMore");
    
    if (btnProjects) {
        btnProjects.addEventListener("click", () => {
            showAllProjects = !showAllProjects;
            if (typeof portfolioData !== "undefined") {
                renderProjects(portfolioData.projects);
            }
        });
    }
    
    if (btnCerts) {
        btnCerts.addEventListener("click", () => {
            showAllCerts = !showAllCerts;
            if (typeof portfolioData !== "undefined") {
                renderCertifications(portfolioData.certifications);
            }
        });
    }
}
