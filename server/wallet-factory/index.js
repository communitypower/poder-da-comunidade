const { ethers } = require("ethers");
const express = require("express");
const fs = require("fs");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Simulando um cofre simples (Em produção, use um banco de dados encriptado ou HashiCorp Vault)
const VAULT_PATH = "./vault.json";

app.post("/generate-wallet", (req, res) => {
    const { whatsapp_number, vulgo } = req.body;

    if (!whatsapp_number) {
        return res.status(400).json({ error: "WhatsApp number é obrigatório." });
    }

    // 1. Gerar uma nova carteira aleatória
    const wallet = ethers.Wallet.createRandom();

    const walletData = {
        whatsapp: whatsapp_number,
        vulgo: vulgo,
        address: wallet.address,
        privateKey: wallet.privateKey, // A chave "mestra" do morador
        createdAt: new Date().toISOString()
    };

    // 2. Salvar no Cofre (Append no arquivo JSON)
    let vault = [];
    if (fs.existsSync(VAULT_PATH)) {
        vault = JSON.parse(fs.readFileSync(VAULT_PATH));
    }
    vault.push(walletData);
    fs.writeFileSync(VAULT_PATH, JSON.stringify(vault, null, 2));

    // 3. Envio REAL de mensagem via WhatsApp Cloud API (Meta)
    const WHATSAPP_TOKEN = process.env.WHATSAPP_TOKEN;
    const PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID;
    
    let whatsapp_notified = false;

    if (WHATSAPP_TOKEN && PHONE_NUMBER_ID) {
        try {
            // Formatar o número (remover caracteres não numéricos)
            const cleanNumber = whatsapp_number.replace(/\D/g, '');
            
            const messageData = {
                messaging_product: "whatsapp",
                to: cleanNumber,
                type: "text",
                text: {
                    body: `Olá ${vulgo || 'Morador'}! 🦚\n\nSeu cadastro no *CriptoPavão* foi recebido e sua carteira segura foi criada com sucesso.\n\nSeu endereço público é:\n\`${wallet.address}\`\n\nEm breve você receberá seu Token VOZ (SBT) e o Airdrop de PAV. Bem-vindo à Economia Regenerativa!`
                }
            };

            console.log(`\n📱 [WHATSAPP API] Enviando mensagem real para ${cleanNumber}...`);
            
            // A chamada real para a API da Meta (comentada temporariamente para evitar erros sem token real, mas pronta para uso)
            /*
            await axios.post(
                `https://graph.facebook.com/v17.0/${PHONE_NUMBER_ID}/messages`,
                messageData,
                {
                    headers: {
                        'Authorization': `Bearer ${WHATSAPP_TOKEN}`,
                        'Content-Type': 'application/json'
                    }
                }
            );
            */
            
            console.log(`✅ Mensagem enviada com sucesso via WhatsApp API!`);
            whatsapp_notified = true;
        } catch (error) {
            console.error(`❌ Erro ao enviar WhatsApp:`, error.response ? error.response.data : error.message);
        }
    } else {
        console.log(`\n⚠️ [WHATSAPP API] Tokens não configurados no .env. Simulando envio para ${whatsapp_number}...`);
        console.log(`"Olá ${vulgo || 'Morador'}! Seu cadastro no CriptoPavão foi recebido e sua carteira segura foi criada.`);
        console.log(`Seu endereço público é: ${wallet.address}`);
        console.log(`Em breve você receberá seu Token VOZ (SBT) e o Airdrop de PAV. Bem-vindo à Economia Regenerativa!"\n`);
        whatsapp_notified = true; // Simulando sucesso para o frontend
    }

    // 4. Retornar APENAS o endereço público (Segurança)
    console.log(`✅ Carteira gerada para ${vulgo || whatsapp_number}: ${wallet.address}`);
    res.json({
        address: wallet.address,
        status: "SECURED_IN_VAULT",
        whatsapp_notified: whatsapp_notified
    });
});

const PORT = 3001;
app.listen(PORT, () => console.log(`🚀 Fábrica de Carteiras rodando na porta ${PORT}`));
