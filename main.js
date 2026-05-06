document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generate-btn');
    const userPrompt = document.getElementById('user-prompt');
    const logicOutput = document.getElementById('logic-output');
    const codeDisplay = document.getElementById('code-display');
    const progressFill = document.getElementById('progress-fill');
    const statusText = document.getElementById('status-text');
    const tabs = document.querySelectorAll('.tab');
    const contentViews = document.querySelectorAll('.content-view');

    // Tab Switching Logic
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            contentViews.forEach(v => v.classList.remove('active'));
            
            tab.classList.add('active');
            document.getElementById(`${tab.dataset.tab}-output`).classList.add('active');
        });
    });

    const mockDecomposition = [
        "识别核心触发器：监控文件系统变更 (watchdog)",
        "定义文件过滤规则：仅处理 .pdf 后缀文件",
        "初始化邮件服务端：配置 SMTP 协议及认证",
        "构建内容提取引擎：集成 PDFMiner 解析文本内容",
        "建立逻辑校验环：确保异常捕获与重试机制"
    ];

    const mockCode = `import time
import os
from watchdog.observers import Observer
from watchdog.events import FileSystemEventHandler
import smtplib
from email.message import EmailMessage

class ScriptLogicHandler(FileSystemEventHandler):
    def on_created(self, event):
        if not event.is_directory and event.src_path.endswith('.pdf'):
            print(f"检测到新文件: {event.src_path}")
            self.process_pdf(event.src_path)

    def process_pdf(self, path):
        # 1. 提取逻辑...
        content = "提取到的PDF内容演示"
        # 2. 发送逻辑...
        self.send_email(content)

    def send_email(self, content):
        # AI 自动配置的邮件逻辑
        pass

if __name__ == "__main__":
    path = "./monitor_folder"
    observer = Observer()
    observer.schedule(ScriptLogicHandler(), path, recursive=False)
    observer.start()
    try:
        while True: time.sleep(1)
    except KeyboardInterrupt:
        observer.stop()
    observer.join()`;

    async function typeCode(code) {
        codeDisplay.textContent = "";
        const lines = code.split('\n');
        for (let i = 0; i < lines.length; i++) {
            codeDisplay.textContent += lines[i] + '\n';
            codeDisplay.scrollTop = codeDisplay.scrollHeight;
            await new Promise(r => setTimeout(r, 40));
        }
    }

    async function runSimulation() {
        if (!userPrompt.value.trim()) {
            alert("请输入您的脚本需求！");
            return;
        }

        // Reset UI
        generateBtn.disabled = true;
        logicOutput.innerHTML = "";
        codeDisplay.textContent = "";
        progressFill.style.width = "0%";
        statusText.textContent = "正在进行逻辑拆解...";
        
        // Switch to logic tab
        tabs[0].click();

        // 1. Decomposition Phase
        for (let i = 0; i < mockDecomposition.length; i++) {
            const step = document.createElement('div');
            step.className = 'logic-step';
            step.innerHTML = `
                <div class="step-number">${i + 1}</div>
                <div class="step-text">${mockDecomposition[i]}</div>
            `;
            logicOutput.appendChild(step);
            progressFill.style.width = `${((i + 1) / mockDecomposition.length) * 40}%`;
            await new Promise(r => setTimeout(r, 800));
        }

        // 2. Code Generation Phase
        statusText.textContent = "正在生成自动化代码...";
        progressFill.style.width = "60%";
        await new Promise(r => setTimeout(r, 500));
        
        tabs[1].click();
        await typeCode(mockCode);
        
        progressFill.style.width = "90%";
        statusText.textContent = "逻辑验证通过，脚本就绪";
        
        await new Promise(r => setTimeout(r, 500));
        progressFill.style.width = "100%";
        generateBtn.disabled = false;
        statusText.textContent = "任务完成";
    }

    generateBtn.addEventListener('click', runSimulation);
});

function scrollToDemo() {
    document.getElementById('demo').scrollIntoView({ behavior: 'smooth' });
}
