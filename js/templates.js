const Templates = [
    {
        id: 'modern-1',
        name: 'مۆدێرن شین',
        category: 'Modern',
        previewColor: '#2563eb',
        render: (data) => `
            <div class="w-full h-full bg-white flex overflow-hidden relative" dir="rtl">
                <div class="w-1/3 h-full bg-[${data.color}] flex flex-col items-center justify-center text-white p-6 relative">
                    <div id="card-logo" class="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mb-4 backdrop-blur-sm relative z-20">
                        ${data.logo ? `<img src="${data.logo}" class="w-20 h-20 object-contain">` : `<span class="text-4xl font-bold">${data.name.charAt(0)}</span>`}
                    </div>
                    <div class="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
                </div>
                <div class="w-2/3 h-full p-10 flex flex-col justify-center relative">
                    <div id="card-text" class="relative z-20">
                        <h2 class="text-3xl font-bold mb-1" style="color: ${data.textColor || data.color}">${data.name}</h2>
                        <p class="uppercase tracking-widest text-sm mb-8 font-semibold" style="color: ${data.textColor || '#6b7280'}">${data.title}</p>
                        
                        <div class="space-y-3 text-sm" style="color: ${data.textColor || '#4b5563'}">
                            ${data.phone ? `<div class="flex items-center gap-3"><i class="fa-solid fa-phone text-[${data.color}]"></i> <span dir="ltr">${data.phone}</span></div>` : ''}
                            ${data.email ? `<div class="flex items-center gap-3"><i class="fa-solid fa-envelope text-[${data.color}]"></i> <span dir="ltr">${data.email}</span></div>` : ''}
                            ${data.website ? `<div class="flex items-center gap-3"><i class="fa-solid fa-globe text-[${data.color}]"></i> <span dir="ltr">${data.website}</span></div>` : ''}
                            ${data.address ? `<div class="flex items-center gap-3"><i class="fa-solid fa-location-dot text-[${data.color}]"></i> ${data.address}</div>` : ''}
                        </div>
                    </div>

                    <div class="absolute bottom-6 left-6 z-20">
                        <div id="card-qr">
                            <div id="qr-target" class="w-16 h-16 opacity-80"></div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    {
        id: 'minimal-1',
        name: 'سادە و پاک',
        category: 'Minimal',
        previewColor: '#1f2937',
        render: (data) => `
            <div class="w-full h-full bg-white p-12 flex flex-col justify-between relative border-[12px] border-double border-gray-100" dir="rtl">
                <div class="flex justify-between items-start">
                    <div id="card-text" class="relative z-20">
                        <h2 class="text-3xl font-bold tracking-tight" style="color: ${data.textColor || '#111827'}">${data.name}</h2>
                        <p class="italic mt-1" style="color: ${data.textColor || '#6b7280'}">${data.title}</p>
                    </div>
                    <div id="card-logo" class="relative z-20">
                        ${data.logo ? `<img src="${data.logo}" class="h-12 object-contain grayscale opacity-70">` : `<div class="text-2xl font-bold text-gray-300 tracking-widest">LOGO</div>`}
                    </div>
                </div>
                
                <div class="flex justify-between items-end relative z-20">
                    <div class="text-xs space-y-1.5" style="color: ${data.textColor || '#6b7280'}">
                        <p dir="ltr">${data.phone}</p>
                        <p dir="ltr">${data.email}</p>
                        <p dir="ltr">${data.website}</p>
                        <p class="max-w-[200px]">${data.address}</p>
                    </div>
                    <div id="card-qr">
                        <div id="qr-target" class="w-14 h-14 mix-blend-multiply"></div>
                    </div>
                </div>
            </div>
        `
    },
    {
        id: 'luxury-1',
        name: 'ئاڵتوونی شاهانە',
        category: 'Luxury',
        previewColor: '#000000',
        render: (data) => `
            <div class="w-full h-full bg-neutral-900 text-white flex relative overflow-hidden" dir="rtl">
                <!-- Gold Curve -->
                <div class="absolute top-0 left-0 w-[60%] h-full bg-gradient-to-br from-yellow-200 via-yellow-500 to-yellow-700 opacity-20 pointer-events-none" style="clip-path: ellipse(80% 100% at 30% 50%);"></div>
                <div class="absolute top-0 left-0 w-[58%] h-full bg-neutral-900 pointer-events-none" style="clip-path: ellipse(80% 100% at 28% 50%);"></div>
                
                <div class="z-10 w-full h-full p-10 flex flex-col justify-center relative">
                    <div id="card-text" class="relative z-20">
                        <div class="flex items-center gap-4 mb-6">
                            <div class="w-1 h-16 bg-gradient-to-b from-yellow-300 to-yellow-600"></div>
                            <div>
                                <h2 class="text-4xl font-bold uppercase tracking-widest" style="color: ${data.textColor || '#fde047'}">${data.name}</h2>
                                <p class="tracking-[0.2em] text-sm mt-1" style="color: ${data.textColor || '#9ca3af'}">${data.title}</p>
                            </div>
                        </div>
                        
                        <div class="grid grid-cols-2 gap-x-8 gap-y-3 text-sm mt-4" style="color: ${data.textColor || '#d1d5db'}">
                            <div class="flex items-center gap-2"><i class="fa-solid fa-phone text-yellow-500"></i> <span dir="ltr">${data.phone}</span></div>
                            <div class="flex items-center gap-2"><i class="fa-solid fa-envelope text-yellow-500"></i> <span dir="ltr">${data.email}</span></div>
                            <div class="flex items-center gap-2"><i class="fa-solid fa-globe text-yellow-500"></i> <span dir="ltr">${data.website}</span></div>
                            <div class="flex items-center gap-2"><i class="fa-solid fa-location-dot text-yellow-500"></i> ${data.address}</div>
                        </div>
                    </div>
                </div>

                <div class="absolute bottom-8 left-8 z-20 border-2 border-yellow-600/30 p-1 bg-white">
                    <div id="card-qr">
                        <div id="qr-target" class="w-16 h-16"></div>
                    </div>
                </div>
            </div>
        `
    },
    {
        id: 'corporate-1',
        name: 'کۆمپانیا سوور',
        category: 'Corporate',
        previewColor: '#dc2626',
        render: (data) => `
            <div class="w-full h-full bg-gray-50 flex flex-col relative" dir="rtl">
                <div class="h-24 bg-[${data.color}] w-full flex items-center px-10 justify-between relative z-20">
                     <div id="card-text-header">
                        <h2 class="text-3xl font-bold text-white" style="color: ${data.textColor || '#ffffff'}">${data.name}</h2>
                     </div>
                     <div class="text-white/80 font-medium">${data.company || 'ناوی کۆمپانیا'}</div>
                </div>
                <div class="flex-1 p-10 flex items-center justify-between relative z-20">
                    <div id="card-text" class="space-y-4">
                        <p class="text-xl font-semibold" style="color: ${data.textColor || data.color}">${data.title}</p>
                        <div class="space-y-2 text-sm" style="color: ${data.textColor || '#374151'}">
                            <p><strong>T:</strong> <span dir="ltr">${data.phone}</span></p>
                            <p><strong>E:</strong> <span dir="ltr">${data.email}</span></p>
                            <p><strong>W:</strong> <span dir="ltr">${data.website}</span></p>
                            <p><strong>A:</strong> ${data.address}</p>
                        </div>
                    </div>
                    <div class="flex flex-col items-center gap-4">
                        <div id="card-logo">
                            ${data.logo ? `<img src="${data.logo}" class="h-16 object-contain">` : ''}
                        </div>
                        <div id="card-qr">
                            <div id="qr-target" class="w-20 h-20"></div>
                        </div>
                    </div>
                </div>
                <div class="h-2 w-full bg-gray-800"></div>
            </div>
        `
    },
    {
        id: 'creative-1',
        name: 'ڕەنگاوڕەنگ',
        category: 'Colorful',
        previewColor: '#8b5cf6',
        render: (data) => `
            <div class="w-full h-full bg-white flex items-center justify-center relative overflow-hidden" dir="rtl">
                <div class="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 opacity-10 pointer-events-none"></div>
                <div class="absolute -top-20 -right-20 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob pointer-events-none"></div>
                <div class="absolute -bottom-20 -left-20 w-64 h-64 bg-yellow-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000 pointer-events-none"></div>
                
                <div class="relative z-10 bg-white/80 backdrop-blur-xl p-8 rounded-2xl shadow-xl border border-white/50 w-[85%] h-[80%] flex flex-col items-center text-center justify-center">
                    <div id="card-logo" class="mb-4">
                        ${data.logo ? `<img src="${data.logo}" class="w-16 h-16 object-contain rounded-xl shadow-lg">` : ''}
                    </div>
                    
                    <div id="card-text">
                        <h2 class="text-3xl font-black mb-1" style="color: ${data.textColor || '#db2777'}">${data.name}</h2>
                        <p class="font-medium mb-6" style="color: ${data.textColor || '#4b5563'}">${data.title}</p>
                        
                        <div class="flex gap-4 text-sm" dir="ltr" style="color: ${data.textColor || '#4b5563'}">
                            <span>${data.phone}</span>
                            <span>•</span>
                            <span>${data.email}</span>
                        </div>
                        <div class="mt-4 text-xs text-gray-400" dir="ltr">${data.website}</div>
                    </div>
                </div>
            </div>
        `
    },
    {
        id: 'geometric-1',
        name: 'ئەندازەیی تاریک',
        category: 'Modern',
        previewColor: '#111827',
        render: (data) => `
            <div class="w-full h-full bg-gray-900 text-white flex relative overflow-hidden" dir="rtl">
                <div class="absolute top-0 right-0 w-64 h-64 bg-[${data.color}] rounded-full mix-blend-overlay filter blur-3xl opacity-20 pointer-events-none"></div>
                <div class="absolute bottom-0 left-0 w-64 h-64 bg-purple-600 rounded-full mix-blend-overlay filter blur-3xl opacity-20 pointer-events-none"></div>
                
                <!-- Geometric Shapes -->
                <div class="absolute top-10 right-10 w-20 h-20 border-2 border-white/10 transform rotate-45 pointer-events-none"></div>
                <div class="absolute bottom-10 left-10 w-32 h-32 border-2 border-white/10 rounded-full pointer-events-none"></div>

                <div class="z-10 w-full h-full p-12 flex flex-col justify-center">
                    <div class="flex items-center gap-6 mb-8 relative z-20">
                        <div id="card-logo">
                            ${data.logo ? `<img src="${data.logo}" class="w-20 h-20 object-contain bg-white/10 p-2 rounded-lg">` : `<div class="w-20 h-20 bg-[${data.color}] rounded-lg flex items-center justify-center text-3xl font-bold">${data.name.charAt(0)}</div>`}
                        </div>
                        <div id="card-text-header">
                            <h2 class="text-4xl font-bold tracking-tight" style="color: ${data.textColor || '#ffffff'}">${data.name}</h2>
                            <p class="text-lg font-medium mt-1" style="color: ${data.textColor || data.color}">${data.title}</p>
                        </div>
                    </div>
                    
                    <div id="card-text" class="grid grid-cols-2 gap-4 text-sm text-gray-300 relative z-20">
                        <div class="flex items-center gap-3 bg-white/5 p-3 rounded-lg"><i class="fa-solid fa-phone text-[${data.color}]"></i> <span dir="ltr">${data.phone}</span></div>
                        <div class="flex items-center gap-3 bg-white/5 p-3 rounded-lg"><i class="fa-solid fa-envelope text-[${data.color}]"></i> <span dir="ltr">${data.email}</span></div>
                        <div class="flex items-center gap-3 bg-white/5 p-3 rounded-lg"><i class="fa-solid fa-globe text-[${data.color}]"></i> <span dir="ltr">${data.website}</span></div>
                        <div class="flex items-center gap-3 bg-white/5 p-3 rounded-lg"><i class="fa-solid fa-location-dot text-[${data.color}]"></i> ${data.address}</div>
                    </div>
                </div>
            </div>
        `
    },
    {
        id: 'nature-1',
        name: 'سروشتی سەوز',
        category: 'Minimal',
        previewColor: '#15803d',
        render: (data) => `
            <div class="w-full h-full bg-[#f0fdf4] flex relative overflow-hidden" dir="rtl">
                <div class="w-1/3 bg-[#dcfce7] h-full flex flex-col items-center justify-center border-l border-green-100 relative z-20">
                     <div id="card-logo">
                        ${data.logo ? `<img src="${data.logo}" class="w-24 h-24 object-contain mb-4">` : `<i class="fa-solid fa-leaf text-6xl text-green-600 mb-4"></i>`}
                     </div>
                     <div id="card-qr">
                        <div id="qr-target" class="w-24 h-24 mix-blend-multiply opacity-80"></div>
                     </div>
                </div>
                <div class="w-2/3 p-10 flex flex-col justify-center relative z-20">
                    <div id="card-text">
                        <h2 class="text-3xl font-bold mb-2" style="color: ${data.textColor || '#14532d'}">${data.name}</h2>
                        <p class="uppercase tracking-wider text-sm font-bold mb-8" style="color: ${data.textColor || '#16a34a'}">${data.title}</p>
                        
                        <div class="space-y-3 font-medium text-sm" style="color: ${data.textColor || '#166534'}">
                            <div class="flex items-center gap-3 border-b border-green-200 pb-2"><i class="fa-solid fa-phone"></i> <span dir="ltr">${data.phone}</span></div>
                            <div class="flex items-center gap-3 border-b border-green-200 pb-2"><i class="fa-solid fa-envelope"></i> <span dir="ltr">${data.email}</span></div>
                            <div class="flex items-center gap-3 border-b border-green-200 pb-2"><i class="fa-solid fa-globe"></i> <span dir="ltr">${data.website}</span></div>
                            <div class="flex items-center gap-3"><i class="fa-solid fa-location-dot"></i> ${data.address}</div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    {
        id: 'tech-1',
        name: 'تەکنەلۆژیای داهاتوو',
        category: 'Modern',
        previewColor: '#0ea5e9',
        render: (data) => `
            <div class="w-full h-full bg-slate-900 flex flex-col relative overflow-hidden" dir="rtl">
                <!-- Grid Background -->
                <div class="absolute inset-0 pointer-events-none" style="background-image: linear-gradient(#1e293b 1px, transparent 1px), linear-gradient(90deg, #1e293b 1px, transparent 1px); background-size: 20px 20px; opacity: 0.2;"></div>
                
                <div class="z-10 flex-1 flex items-center justify-between p-12 relative">
                    <div id="card-text">
                        <div class="inline-block px-3 py-1 bg-[${data.color}] text-white text-xs rounded mb-4">DEV_MODE: ON</div>
                        <h2 class="text-4xl font-bold mb-2" style="color: ${data.textColor || '#ffffff'}">&lt;${data.name} /&gt;</h2>
                        <p class="text-xl" style="color: ${data.textColor || data.color}">${data.title}</p>
                        
                        <div class="mt-8 space-y-2 text-sm" style="color: ${data.textColor || '#94a3b8'}">
                            <p>> const phone = "<span class="text-white" dir="ltr">${data.phone}</span>";</p>
                            <p>> const email = "<span class="text-white" dir="ltr">${data.email}</span>";</p>
                            <p>> const site = "<span class="text-white" dir="ltr">${data.website}</span>";</p>
                        </div>
                    </div>
                    
                    <div class="flex flex-col items-center gap-4">
                         <div id="card-logo" class="w-24 h-24 border-2 border-[${data.color}] rounded-lg p-1 relative">
                            <div class="absolute -top-1 -right-1 w-2 h-2 bg-[${data.color}]"></div>
                            <div class="absolute -bottom-1 -left-1 w-2 h-2 bg-[${data.color}]"></div>
                            ${data.logo ? `<img src="${data.logo}" class="w-full h-full object-contain">` : `<div class="w-full h-full bg-slate-800 flex items-center justify-center text-2xl text-[${data.color}]">IO</div>`}
                         </div>
                         <div id="card-qr">
                            <div id="qr-target" class="w-20 h-20 bg-white p-1"></div>
                         </div>
                    </div>
                </div>
                <div class="h-1 w-full bg-gradient-to-r from-[${data.color}] to-purple-600"></div>
            </div>
        `
    },
    {
        id: 'brush-1',
        name: 'فڵچەی هونەری',
        category: 'Creative',
        previewColor: '#f43f5e',
        render: (data) => `
            <div class="w-full h-full bg-stone-100 flex items-center justify-center relative overflow-hidden" dir="rtl">
                <!-- Brush Stroke Background -->
                <div class="absolute top-0 left-0 w-full h-full bg-white pointer-events-none"></div>
                <div class="absolute top-[-50%] right-[-20%] w-[80%] h-[200%] bg-[${data.color}] transform -rotate-12 opacity-10 pointer-events-none" style="clip-path: polygon(0 0, 100% 0, 80% 100%, 20% 100%);"></div>
                <div class="absolute bottom-0 left-0 w-full h-24 bg-[${data.color}] opacity-90 pointer-events-none" style="clip-path: polygon(0 20%, 100% 0, 100% 100%, 0% 100%);"></div>
                
                <div class="relative z-10 w-[90%] h-[85%] border-4 border-stone-800 p-8 flex flex-col justify-between">
                    <div class="flex justify-between items-start">
                        <div id="card-text-header">
                            <h2 class="text-4xl font-black uppercase" style="color: ${data.textColor || '#292524'}">${data.name}</h2>
                            <span class="bg-stone-800 text-white px-2 py-1 text-sm font-bold">${data.title}</span>
                        </div>
                        <div id="card-logo">
                            ${data.logo ? `<img src="${data.logo}" class="w-16 h-16 object-contain grayscale">` : ''}
                        </div>
                    </div>
                    
                    <div class="flex justify-between items-end">
                        <div id="card-text" class="font-bold text-sm space-y-1" style="color: ${data.textColor || '#44403c'}">
                            <p dir="ltr">${data.phone}</p>
                            <p dir="ltr">${data.email}</p>
                            <p dir="ltr">${data.website}</p>
                        </div>
                        <div id="card-qr">
                            <div id="qr-target" class="w-16 h-16 border-2 border-stone-800 p-1"></div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    {
        id: 'custom-1',
        name: 'دیزاینی تایبەت',
        category: 'Custom',
        previewColor: '#94a3b8',
        render: (data) => `
            <div class="w-full h-full bg-white flex flex-col relative overflow-hidden" dir="rtl">
                <!-- Custom Background -->
                ${data.customBackground ?
                `<div class="absolute inset-0 bg-cover bg-center z-0 pointer-events-none" style="background-image: url('${data.customBackground}');"></div>` :
                `<div class="absolute inset-0 flex items-center justify-center bg-gray-100 text-gray-400 z-0 pointer-events-none">
                        <div class="text-center">
                            <i class="fa-solid fa-image text-4xl mb-2"></i>
                            <p>وێنەی دیزاینەکەت بار بکە</p>
                        </div>
                    </div>`
            }
                
                <!-- Overlay Content (Editable) -->
                <div class="relative z-10 w-full h-full p-8 flex flex-col justify-center">
                    <!-- We add a subtle text shadow to ensure readability on any background -->
                    <div id="card-text" style="text-shadow: 0 2px 4px rgba(0,0,0,0.3);">
                        <h2 class="text-4xl font-bold mb-2" style="color: ${data.textColor || '#ffffff'}">${data.name}</h2>
                        <p class="text-xl font-medium mb-6" style="color: ${data.textColor || '#f3f4f6'}">${data.title}</p>
                        
                        <div class="space-y-2 text-sm font-medium" style="color: ${data.textColor || '#e5e7eb'}">
                            <p dir="ltr">${data.phone}</p>
                            <p dir="ltr">${data.email}</p>
                            <p dir="ltr">${data.website}</p>
                            <p>${data.address}</p>
                        </div>
                    </div>

                    <!-- Logo & QR Positioned -->
                    <div class="absolute top-8 left-8">
                        <div id="card-logo">
                            ${data.logo ? `<img src="${data.logo}" class="w-16 h-16 object-contain drop-shadow-lg">` : ''}
                        </div>
                    </div>
                    <div class="absolute bottom-8 left-8 bg-white/90 p-1 rounded">
                        <div id="card-qr">
                            <div id="qr-target" class="w-16 h-16"></div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    {
        id: 'blue-wave-1',
        name: 'شەپۆلی شین',
        category: 'Modern',
        previewColor: '#0f172a',
        render: (data) => `
            <div class="w-full h-full bg-white flex relative overflow-hidden" dir="rtl">
                <!-- Blue Waves -->
                <div class="absolute top-0 left-0 w-full h-full pointer-events-none">
                    <div class="absolute top-0 left-0 w-[120%] h-full bg-[#0f172a] origin-bottom-left transform -skew-x-12 translate-x-1/2 rounded-bl-[100px]"></div>
                    <div class="absolute top-0 left-0 w-[120%] h-full bg-[#0ea5e9] origin-bottom-left transform -skew-x-12 translate-x-[45%] rounded-bl-[120px] opacity-80"></div>
                    <div class="absolute top-0 left-0 w-[120%] h-full bg-[#38bdf8] origin-bottom-left transform -skew-x-12 translate-x-[40%] rounded-bl-[140px] opacity-60"></div>
                </div>

                <div class="relative z-10 w-full h-full flex">
                    <!-- Right Side (White) -->
                    <div class="w-1/2 h-full p-8 flex flex-col justify-center">
                        <div id="card-text" class="mb-6">
                            <div id="card-logo" class="mb-4">
                                ${data.logo ? `<img src="${data.logo}" class="h-16 object-contain">` : ''}
                            </div>
                            <h2 class="text-3xl font-bold text-slate-800" style="color: ${data.textColor || '#1e293b'}">${data.name}</h2>
                            <p class="text-lg text-blue-600 font-medium" style="color: ${data.textColor || '#2563eb'}">${data.title}</p>
                        
                            <div class="space-y-2 text-sm text-slate-600 mt-4" style="color: ${data.textColor || '#475569'}">
                                <p dir="ltr"><i class="fa-solid fa-phone text-blue-500 w-5"></i> ${data.phone}</p>
                                <p dir="ltr"><i class="fa-solid fa-envelope text-blue-500 w-5"></i> ${data.email}</p>
                                <p dir="ltr"><i class="fa-solid fa-globe text-blue-500 w-5"></i> ${data.website}</p>
                                <p><i class="fa-solid fa-location-dot text-blue-500 w-5"></i> ${data.address}</p>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Left Side (Dark) -->
                    <div class="w-1/2 h-full flex items-center justify-center">
                        <div class="bg-white p-2 rounded-lg shadow-lg">
                            <div id="card-qr">
                                <div id="qr-target" class="w-24 h-24"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    {
        id: 'gold-wave-1',
        name: 'ئاڵتوونی کلاسیک',
        category: 'Luxury',
        previewColor: '#ca8a04',
        render: (data) => `
            <div class="w-full h-full bg-[#1c1c1c] flex relative overflow-hidden" dir="rtl">
                <!-- Gold Wave Background -->
                <div class="absolute inset-0 bg-white pointer-events-none" style="clip-path: ellipse(70% 100% at 80% 50%);"></div>
                <div class="absolute inset-0 bg-[#eab308] opacity-90 pointer-events-none" style="clip-path: ellipse(72% 100% at 78% 50%); z-index: 1;"></div>
                <div class="absolute inset-0 bg-[#ca8a04] pointer-events-none" style="clip-path: ellipse(72% 100% at 76% 50%); z-index: 2;"></div>
                <div class="absolute inset-0 bg-[#1c1c1c] pointer-events-none" style="clip-path: ellipse(72% 100% at 74% 50%); z-index: 3;"></div>

                <div class="relative z-10 w-full h-full flex">
                    <!-- Right Content (Dark) -->
                    <div class="w-[60%] h-full p-8 flex flex-col justify-center text-white">
                        <div id="card-text">
                            <div class="border-r-4 border-yellow-500 pr-4 mb-6">
                                <h2 class="text-3xl font-bold" style="color: ${data.textColor || '#ffffff'}">${data.name}</h2>
                                <p class="text-yellow-500 tracking-wider" style="color: ${data.textColor || '#eab308'}">${data.title}</p>
                            </div>
                            
                            <div class="space-y-3 text-sm text-gray-300" style="color: ${data.textColor || '#d1d5db'}">
                                <div class="flex items-center gap-3"><i class="fa-solid fa-phone text-yellow-500"></i> <span dir="ltr">${data.phone}</span></div>
                                <div class="flex items-center gap-3"><i class="fa-solid fa-envelope text-yellow-500"></i> <span dir="ltr">${data.email}</span></div>
                                <div class="flex items-center gap-3"><i class="fa-solid fa-globe text-yellow-500"></i> <span dir="ltr">${data.website}</span></div>
                                <div class="flex items-center gap-3"><i class="fa-solid fa-location-dot text-yellow-500"></i> ${data.address}</div>
                            </div>
                        </div>
                    </div>

                    <!-- Left Content (White Area) -->
                    <div class="w-[40%] h-full flex flex-col items-center justify-center relative z-20">
                         <div id="card-logo">
                            ${data.logo ? `<img src="${data.logo}" class="w-24 h-24 object-contain mb-4">` : ''}
                         </div>
                         <div id="card-qr">
                            <div id="qr-target" class="w-20 h-20 mix-blend-multiply"></div>
                         </div>
                    </div>
                </div>
            </div>
        `
    },
    {
        id: 'gold-vertical-1',
        name: 'ئاڵتوونی ستوونی',
        category: 'Luxury',
        previewColor: '#fbbf24',
        render: (data) => `
            <div class="w-full h-full bg-[#1a1a1a] flex relative overflow-hidden" dir="rtl">
                <!-- Vertical Gold Bar -->
                <div class="absolute right-8 top-1/2 -translate-y-1/2 w-12 h-[80%] bg-gradient-to-b from-yellow-300 via-yellow-500 to-yellow-600 rounded-full flex flex-col items-center justify-around py-4 shadow-lg z-20 pointer-events-none">
                    <i class="fa-solid fa-location-dot text-black text-lg"></i>
                    <i class="fa-solid fa-phone text-black text-lg"></i>
                    <i class="fa-solid fa-envelope text-black text-lg"></i>
                    <i class="fa-solid fa-globe text-black text-lg"></i>
                </div>

                <!-- Background Curves -->
                <div class="absolute top-0 left-0 w-full h-full bg-white pointer-events-none" style="clip-path: ellipse(60% 100% at 20% 50%);"></div>
                <div class="absolute top-0 left-0 w-full h-full bg-[#fbbf24] opacity-80 pointer-events-none" style="clip-path: ellipse(60% 100% at 22% 50%); z-index: 1;"></div>

                <div class="relative z-10 w-full h-full flex">
                    <!-- Right Side (Dark) -->
                    <div class="w-1/2 h-full p-8 pr-24 flex flex-col justify-center text-right">
                        <div id="card-text">
                            <h2 class="text-3xl font-bold text-white mb-1" style="color: ${data.textColor || '#ffffff'}">${data.name}</h2>
                            <p class="text-yellow-400 mb-8" style="color: ${data.textColor || '#fbbf24'}">${data.title}</p>
                            
                            <div class="space-y-4 text-xs text-gray-400 text-right" dir="ltr">
                                 <p>${data.address}</p>
                                 <p>${data.phone}</p>
                                 <p>${data.email}</p>
                                 <p>${data.website}</p>
                            </div>
                        </div>
                    </div>

                    <!-- Left Side (White) -->
                    <div class="w-1/2 h-full flex flex-col items-center justify-center p-8">
                        <div id="card-logo">
                            ${data.logo ? `<img src="${data.logo}" class="w-32 h-32 object-contain mb-6">` : ''}
                        </div>
                        <div id="card-qr">
                            <div id="qr-target" class="w-20 h-20"></div>
                        </div>
                    </div>
                </div>
            </div>
        `
    }
];
