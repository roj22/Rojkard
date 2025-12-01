// Main App Logic

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Editor
    editor.render();

    // 2. Tab Navigation
    const tabs = document.querySelectorAll('[data-tab]');
    const panels = document.querySelectorAll('.tab-panel');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs
            tabs.forEach(t => {
                t.classList.remove('active-tab', 'text-primary');
                t.classList.add('text-gray-500');
            });

            // Add active class to clicked tab
            tab.classList.add('active-tab', 'text-primary');
            tab.classList.remove('text-gray-500');

            // Hide all panels
            panels.forEach(p => p.classList.add('hidden'));

            // Show target panel
            const target = document.getElementById(`panel-${tab.dataset.tab}`);
            target.classList.remove('hidden');
        });
    });

    // 3. Input Listeners (Real-time update)
    const inputs = ['Name', 'Title', 'Company', 'Phone', 'Email', 'Website', 'Address'];
    inputs.forEach(field => {
        const el = document.getElementById(`input${field}`);
        if (el) {
            el.addEventListener('input', (e) => {
                editor.updateState(field.toLowerCase(), e.target.value);
            });
        }
    });

    // 4. Template Selection
    const templateGrid = document.getElementById('templateGrid');
    Templates.forEach(t => {
        const div = document.createElement('div');
        div.className = `template-item bg-gray-100 rounded-lg overflow-hidden relative ${t.id === editor.state.templateId ? 'selected' : ''}`;
        div.innerHTML = `
            <div class="absolute inset-0 flex items-center justify-center text-xs font-bold text-gray-400 pointer-events-none">
                ${t.name}
            </div>
            <div class="absolute bottom-0 w-full h-1 bg-[${t.previewColor}]"></div>
        `;
        div.addEventListener('click', () => {
            // Update selection UI
            document.querySelectorAll('.template-item').forEach(i => i.classList.remove('selected'));
            div.classList.add('selected');

            // Update Editor
            editor.updateState('templateId', t.id);
        });
        templateGrid.appendChild(div);
    });

    // 4.5 Custom Design Upload
    const customBtn = document.getElementById('uploadCustomBtn');
    const customInput = document.getElementById('customBgInput');

    if (customBtn && customInput) {
        // Click handled by label tag natively

        customInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    // 1. Set the background image
                    editor.updateState('customBackground', event.target.result);
                    // 2. Switch to the custom template
                    editor.updateState('templateId', 'custom-1');

                    // Update UI selection
                    document.querySelectorAll('.template-item').forEach(i => i.classList.remove('selected'));
                    // Find and select the custom template item (it's the last one usually)
                    const customItem = Array.from(document.querySelectorAll('.template-item')).find(el => el.innerText.includes('دیزاینی تایبەت'));
                    if (customItem) customItem.classList.add('selected');
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // 5. Color Palette
    const paletteContainer = document.getElementById('colorPalette');
    const defaultColors = ['#2563eb', '#dc2626', '#16a34a', '#d97706', '#9333ea', '#000000'];
    defaultColors.forEach(color => {
        const btn = document.createElement('button');
        btn.className = 'w-8 h-8 rounded-full border border-gray-200 hover:scale-110 transition';
        btn.style.backgroundColor = color;
        btn.addEventListener('click', () => {
            editor.updateState('color', color);
            document.getElementById('customColor').value = color;
        });
        paletteContainer.appendChild(btn);
    });

    document.getElementById('customColor').addEventListener('input', (e) => {
        editor.updateState('color', e.target.value);
    });

    // 5.5 Text Color
    document.getElementById('textColor').addEventListener('input', (e) => {
        editor.updateState('textColor', e.target.value);
    });

    // 6. Font Selection
    document.getElementById('fontSelect').addEventListener('change', (e) => {
        editor.updateState('font', e.target.value);
    });

    // 6.5 Advanced Text Styling
    document.getElementById('fontSizeSelect').addEventListener('change', (e) => {
        editor.updateState('fontSize', e.target.value);
    });

    document.querySelectorAll('.align-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            editor.updateState('textAlign', btn.dataset.align);

            // Update UI immediately for better feel
            document.querySelectorAll('.align-btn').forEach(b => {
                b.classList.remove('bg-gray-200', 'text-primary');
            });
            btn.classList.add('bg-gray-200', 'text-primary');
        });
    });

    // 7. Logo Upload
    document.getElementById('logoInput').addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                editor.updateState('logo', event.target.result);
                // Show remove bg button (mock)
                document.getElementById('removeBgBtn').classList.remove('hidden');
            };
            reader.readAsDataURL(file);
        }
    });

    // 8. Toolbar Actions
    document.getElementById('downloadBtn').addEventListener('click', () => {
        exportToImage('cardCanvas', `BusinessCard-${editor.state.name}`);
    });

    document.querySelector('button[title="Undo"]').addEventListener('click', () => editor.undo());
    document.querySelector('button[title="Redo"]').addEventListener('click', () => editor.redo());
    document.getElementById('flipBtn').addEventListener('click', () => editor.flip());
    document.getElementById('resetBtn').addEventListener('click', () => {
        if (confirm('Are you sure you want to reset everything?')) {
            editor.reset();
        }
    });

    // 9. AI Assistant (Gemini Chat)
    const apiKeyInput = document.getElementById('apiKeyInput');
    const chatHistory = document.getElementById('chatHistory');
    const promptInput = document.getElementById('aiPromptInput');
    const sendBtn = document.getElementById('aiSendBtn');

    // Load API Key
    const savedKey = localStorage.getItem('gemini_api_key');
    if (savedKey && apiKeyInput) apiKeyInput.value = savedKey;

    if (apiKeyInput) {
        apiKeyInput.addEventListener('input', (e) => {
            localStorage.setItem('gemini_api_key', e.target.value);
        });
    }

    function addMessage(text, isUser = false) {
        const div = document.createElement('div');
        div.className = 'flex gap-2 ' + (isUser ? 'flex-row-reverse' : '');

        div.innerHTML = `
            <div class="w-8 h-8 rounded-full ${isUser ? 'bg-blue-100' : 'bg-purple-100'} flex items-center justify-center shrink-0">
                <i class="fa-solid ${isUser ? 'fa-user text-blue-600' : 'fa-robot text-purple-600'} text-xs"></i>
            </div>
            <div class="${isUser ? 'bg-blue-600 text-white' : 'bg-white border text-gray-700'} p-3 rounded-lg ${isUser ? 'rounded-tl-none' : 'rounded-tr-none'} shadow-sm text-sm max-w-[85%]">
                ${text}
            </div>
        `;
        chatHistory.appendChild(div);
        chatHistory.scrollTop = chatHistory.scrollHeight;
    }

    if (sendBtn && promptInput) {
        sendBtn.addEventListener('click', async () => {
            const prompt = promptInput.value.trim();
            const apiKey = apiKeyInput.value.trim();

            if (!prompt) return;
            if (!apiKey) {
                addMessage('تکایە سەرەتا کلیل (API Key) داخڵ بکە.', false);
                return;
            }

            // User Message
            addMessage(prompt, true);
            promptInput.value = '';

            // Loading
            const loadingId = 'loading-' + Date.now();
            const loadingDiv = document.createElement('div');
            loadingDiv.id = loadingId;
            loadingDiv.className = 'flex gap-2';
            loadingDiv.innerHTML = `
                <div class="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center shrink-0">
                    <i class="fa-solid fa-robot text-purple-600 text-xs"></i>
                </div>
                <div class="bg-white p-3 rounded-lg rounded-tr-none shadow-sm text-sm text-gray-500 border italic">
                    <i class="fa-solid fa-spinner fa-spin"></i> خەریکی بیرکردنەوەم...
                </div>
            `;
            chatHistory.appendChild(loadingDiv);
            chatHistory.scrollTop = chatHistory.scrollHeight;

            try {
                const config = await AIAssistant.generate(prompt, apiKey);

                // Remove Loading
                document.getElementById(loadingId).remove();

                // Apply Changes
                editor.setState({
                    templateId: config.templateId,
                    color: config.color,
                    textColor: config.textColor,
                    font: config.font
                });

                // Update UI Inputs
                document.getElementById('customColor').value = config.color;
                document.getElementById('textColor').value = config.textColor;
                document.getElementById('fontSelect').value = config.font;

                // Select template in grid
                document.querySelectorAll('.template-item').forEach(i => i.classList.remove('selected'));
                // Visual feedback only as we don't have easy ID access to grid items without re-rendering

                // Success Message
                addMessage(`<strong>${config.tagline}</strong><br>دیزاینەکەم نوێکردەوە بەپێی داواکارییەکەت.`, false);

            } catch (error) {
                document.getElementById(loadingId).remove();
                addMessage(`هەڵەیەک ڕوویدا: ${error.message}`, false);
            }
        });
    }
    // 10. Persistence (Save/Load)
    const savedProjectsList = document.getElementById('savedProjectsList');

    // Add Save Button to Toolbar (dynamically if not present in HTML)
    // We'll add it next to "Reset"
    const resetBtn = document.getElementById('resetBtn');
    if (resetBtn && !document.getElementById('saveProjectBtn')) {
        const saveBtn = document.createElement('button');
        saveBtn.id = 'saveProjectBtn';
        saveBtn.className = 'px-3 py-1 text-sm border rounded hover:bg-gray-50 ml-2';
        saveBtn.innerHTML = '<i class="fa-solid fa-floppy-disk"></i> خەزنکردن';
        resetBtn.parentNode.insertBefore(saveBtn, resetBtn);

        saveBtn.addEventListener('click', () => {
            const name = prompt('ناوی پرۆژەکە بنووسە:', editor.state.name || 'My Card');
            if (name) {
                editor.saveProject(name);
                alert('پرۆژەکە بە سەرکەوتوویی خەزنکرا!');
                renderSavedProjects(); // Refresh list if open
            }
        });
    }

    function renderSavedProjects() {
        if (!savedProjectsList) return;
        const projects = editor.getSavedProjects();
        savedProjectsList.innerHTML = '';

        if (projects.length === 0) {
            savedProjectsList.innerHTML = '<p class="text-sm text-gray-500 text-center py-10">هیچ دیزاینێک خەزن نەکراوە.</p>';
            return;
        }

        projects.reverse().forEach(p => {
            const div = document.createElement('div');
            div.className = 'bg-gray-50 p-3 rounded-lg border flex items-center justify-between group hover:border-primary transition';
            div.innerHTML = `
                <div>
                    <h4 class="font-bold text-sm text-gray-800">${p.name}</h4>
                    <p class="text-xs text-gray-500">${p.date}</p>
                </div>
                <div class="flex gap-2 opacity-0 group-hover:opacity-100 transition">
                    <button class="text-blue-600 hover:text-blue-800" title="Load" onclick="loadProject('${p.id}')">
                        <i class="fa-solid fa-folder-open"></i>
                    </button>
                    <button class="text-red-600 hover:text-red-800" title="Delete" onclick="deleteProject('${p.id}')">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            `;
            savedProjectsList.appendChild(div);
        });
    }

    // Expose functions to global scope for onclick handlers
    window.loadProject = (id) => {
        if (confirm('ئایا دەتەوێت ئەم دیزاینە بکەیتەوە؟ گۆڕانکارییەکانی ئێستات دەسڕێنەوە.')) {
            if (editor.loadProject(id)) {
                // Switch to details tab or design tab?
                // Let's stay on saved tab or switch to details.
                // Maybe switch to details to see info.
                document.querySelector('[data-tab="details"]').click();
            }
        }
    };

    window.deleteProject = (id) => {
        if (confirm('ئایا دڵنیایت لە سڕینەوەی ئەم دیزاینە؟')) {
            editor.deleteProject(id);
            renderSavedProjects();
        }
    };

    // Re-render list when tab is clicked
    document.querySelector('[data-tab="saved"]').addEventListener('click', renderSavedProjects);

});
