/**
 * SMART CAMPUS CONNECT (SCC) LEADERBOARD ENGINE
 * Architecture System Version: 2.2.0 - Stable High-Fidelity
 */

async function fetchLeaderboard() {
    const container = document.getElementById('leaderboardList');
    if (!container) return; // Silent exit if component not found on current view

    try {
        // Fetch raw data payload from the central API endpoint
        const response = await fetch(SCC_API_BASE + '/students/leaderboard');
        if (!response.ok) throw new Error(`HTTP Matrix Error: ${response.status}`);

        const dataPayload = await response.json();
        
        // 1. ROBUST SECURITY & DATA CLEANING: Filter down to students and sort by descending XP
        const sortedStudents = dataPayload
            .filter(user => user && user.role === 'STUDENT')
            .sort((nodeA, nodeB) => {
                const xpA = nodeA.experiencePoints || nodeA.xp || 0;
                const xpB = nodeB.experiencePoints || nodeB.xp || 0;
                return xpB - xpA; // Descending Sort
            });

        // Slice array list loop to show top 5 global players max on landing nexus
        const topFiveNodes = sortedStudents.slice(0, 5);

        if (topFiveNodes.length === 0) {
            container.innerHTML = `
                <div class="py-8 text-center text-xs font-bold text-slate-600 uppercase tracking-widest border border-dashed border-white/5 rounded-2xl">
                    No active runtime node footprints synced inside rankings directory.
                </div>`;
            return;
        }

        // 2. DYNAMIC COMPONENT DOM GENERATION LAYER
        container.innerHTML = topFiveNodes.map((student, index) => {
            const rank = index + 1;
            const currentXP = student.experiencePoints || student.xp || 0;
            const isCertified = currentXP >= 500; // Matches our 500 XP platform threshold

            // Assign structural color styles based on high-tier leaderboard ranks
            let rankColorClass = "text-slate-600";
            let rowBorderClass = "border-white/5 bg-white/5";
            
            if (rank === 1) {
                rankColorClass = "text-yellow-400 font-black drop-shadow-[0_0_10px_rgba(234,179,8,0.3)]";
                rowBorderClass = "border-yellow-500/10 bg-gradient-to-r from-yellow-500/5 to-transparent";
            } else if (rank === 2) {
                rankColorClass = "text-slate-300 font-black";
                rowBorderClass = "border-slate-400/10 bg-gradient-to-r from-slate-400/5 to-transparent";
            } else if (rank === 3) {
                rankColorClass = "text-amber-600 font-black";
                rowBorderClass = "border-amber-700/10 bg-gradient-to-r from-amber-700/5 to-transparent";
            }

            return `
                <div class="flex items-center justify-between p-5 rounded-[2rem] border transition-all hover:border-cyan-500/30 group ${rowBorderClass} mb-3">
                    <div class="flex items-center gap-5">
                        <div class="text-lg font-black italic tracking-tighter w-8 ${rankColorClass}">
                            #${rank.toString().padStart(2, '0')}
                        </div>
                        
                        <div class="relative">
                            <div class="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center border border-white/10 group-hover:border-cyan-500/40 transition-all">
                                <span class="text-sm font-black uppercase tracking-wider text-white">
                                    ${student.fullName ? student.fullName.charAt(0) : '?'}
                                </span>
                            </div>
                            ${isCertified ? `
                                <div class="absolute -top-1 -right-1 w-5 h-5 bg-cyan-500 rounded-full border-2 border-[#020617] flex items-center justify-center shadow-lg shadow-cyan-500/30 animate-pulse">
                                    <i class="fas fa-check text-[8px] text-slate-950"></i>
                                </div>
                            ` : ''}
                        </div>

                        <div>
                            <h4 class="text-xs font-black uppercase tracking-tight text-white group-hover:text-cyan-400 transition-colors">
                                ${student.fullName || "Unknown Node"}
                            </h4>
                            <div class="flex gap-2 items-center mt-1">
                                <p class="text-[8px] text-slate-500 font-black uppercase tracking-widest">Student Node</p>
                                ${isCertified ? `
                                    <span class="px-1.5 py-0.5 bg-cyan-500/10 text-cyan-400 text-[6px] font-black rounded uppercase tracking-wider border border-cyan-500/20">
                                        Verified Tier
                                    </span>
                                ` : ''}
                            </div>
                        </div>
                    </div>

                    <div class="text-right">
                        <div class="text-sm font-black text-cyan-400 italic tracking-tight">
                            ${currentXP.toLocaleString()} <span class="text-[9px] uppercase font-bold tracking-widest text-slate-500 not-italic ml-0.5">XP</span>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

    } catch (err) {
        console.error("> Core Leaderboard Engine Exception Interrupted:", err);
        container.innerHTML = `
            <div class="py-8 text-center text-[10px] font-black text-red-400/60 uppercase tracking-widest border border-dashed border-red-500/10 rounded-2xl">
                ⚠️ Mainframe link timeout: Global standings registry offline.
            </div>`;
    }
}

// Bind to event cycle execution hook
document.addEventListener('DOMContentLoaded', fetchLeaderboard);