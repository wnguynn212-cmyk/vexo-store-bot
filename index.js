import express from 'express';
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Bot Vexo Store đang chạy online!');
});

app.listen(port, () => {
  console.log(`Máy chủ ảo đang chạy ở cổng ${port}`);
});
import { Client, GatewayIntentBits, EmbedBuilder, ActionRowBuilder, StringSelectMenuBuilder, StringSelectMenuOptionBuilder } from 'discord.js';
import dotenv from 'dotenv';

// Tải cấu hình biến môi trường từ file .env
dotenv.config();

// Khởi tạo bot với đầy đủ quyền hạn cần thiết
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

const PREFIX = '!';

// Định nghĩa bảng giá chi tiết
const BANG_GIA = {
    discord_co: {
        title: "📜 Discord Accounts Cổ",
        desc: "• **Discord 2017:** 75,000 VNĐ\n• **Discord 2018:** 60,000 VNĐ\n• **Discord 2019:** 50,000 VNĐ\n• **Discord 2020:** 35,000 VNĐ\n• **Discord 2021:** 30,000 VNĐ"
    },
    discord_badge: {
        title: "💎 Discord Accounts Badge Cổ",
        desc: "👑 **DỊCH VỤ ORDER HUY HIỆU DISCORD:** 1,000,000 VNĐ\n\n*Chuyên:* \n• Huy hiệu Nitro lâu năm\n• Huy hiệu Server Boost\n\n**Cam kết:**\n• Quy trình an toàn\n• Thông tin acc rõ ràng\n• Bảo hành đầy đủ\n• Bao back nếu lỗi từ dịch vụ\n\n*Mở ticket để được hỗ trợ riêng tư.*"
    },
    boost_server: {
        title: "🔮 Bút Server - Boost Server",
        desc: "💖 **Gói thời hạn:**\n• **14x Bút LV3 1 tháng** → 100k\n• **14x Bút LV3 3 tháng** → 250k\n\n⚠️ **Lưu ý:**\n• Giá có thể thay đổi theo thời điểm, vui lòng mở ticket để xác nhận trước khi mua.\n• Full bảo hành 1 đổi 1 đến khi hết thời gian đơn hàng.\n• Chỉ cần gửi link server, không cần cung cấp thêm bất cứ thông tin nào khác."
    },
    buff_mem: {
        title: "👥 Buff Member",
        desc: "• 🚀 **Mem onl** → 100k / 1.000 mem\n• 👤 **Mem off** → 60k / 1.000 mem\n\n⚠️ **Lưu ý:**\n• Giá có thể thay đổi theo thời điểm, vui lòng mở ticket để xác nhận trước khi mua.\n• Bảo hành 1 năm.\n• Chỉ cần gửi link server, không cần cung cấp thêm bất cứ thông tin nào khác."
    },
    capcut: {
        title: "🎬 CapCut Pro",
        desc: "• **CapCut Pro 1 Tháng:** 24,000 VNĐ\n• **CapCut Pro 3 Tháng:** 40,000 VNĐ\n• **CapCut Pro 6 tháng:** 80,000 VNĐ\n• **CapCut Pro 1 Năm:** 140,000 VNĐ\n\n**THÔNG TIN:**\n• **Định dạng:** Mail | Pass\n• **Ưu điểm:** Mở khóa chức năng Pro, edit dễ dàng, tải không logo\n• **Bảo hành:** Trong suốt thời gian sử dụng\n• **Lưu ý:** Tối đa 2 thiết bị"
    },
    netflix: {
        title: "🍿 Netflix Premium",
        desc: "• **Netflix 1 Tháng:** 50,000 VNĐ\n• **Netflix 3 Tháng:** 135,000 VNĐ\n• **Netflix 6 Tháng:** 240,000 VNĐ\n• **Netflix 1 Năm:** 400,000 VNĐ\n\n**THÔNG TIN:**\n• **Định dạng:** Tài khoản | Mật khẩu | Profile | PIN\n• **Tài khoản:** Việt Nam, không scan\n• **Thiết bị:** TV, điện thoại, Laptop, iPad\n• **Đăng nhập:** Tối đa 5 máy xem cùng lúc 1 máy\n• **Bảo hành:** Full time theo thời gian mua\n• **Lưu ý:** Không thay đổi pass, không chia sẻ, chỉ dùng tại VN"
    },
    youtube: {
        title: "📺 YouTube Premium",
        desc: "• **YouTube Premium 1 Năm:** 36,000 VNĐ\n\n**GHI CHÚ:**\n• Bảo hành full time thời gian sử dụng"
    },
    spotify: {
        title: "🎵 Spotify Premium",
        desc: "• **Spotify Premium 2 Năm:** 400,000 VNĐ\n\n**THÔNG TIN:**\n• **Định dạng:** Tài khoản | Mật khẩu\n• **Tính năng:** Nghe không giới hạn, không quảng cáo, chọn bài hát tự do, chất lượng cao\n• **Bảo hành:** 1 đổi 1 trong thời gian sử dụng\n• **Lưu ý:** Không thay đổi thông tin tài khoản"
    },
    locket: {
        title: "💛 LOCKET GOLD VĨNH VIỄN",
        desc: "• **LOCKET GOLD VĨNH VIỄN:** 30,000 VNĐ"
    },
    videostar: {
        title: "⭐ VIDEOSTAR PRO",
        desc: "• **VIDEOSTAR PRO 1 NĂM:** 100,000 VNĐ"
    }
};

client.on('clientReady', () => {
    console.log(`Bot đã đăng nhập thành công dưới tên: ${client.user.tag}`);
});

// Xử lý lệnh chat nhắn tin
client.on('messageCreate', async (message) => {
    if (message.author.bot || !message.content.startsWith(PREFIX)) return;

    const command = message.content.slice(PREFIX.length).trim().toLowerCase();

    if (command === 'nshop') {
        const mainEmbed = new EmbedBuilder()
            .setTitle('👑 VEXO STORE 👑')
            .setDescription(
                '🌐 **Vui lòng click vào ô chọn sản phẩm bên dưới.**\n\n' +
                '✨ **Sau đó, hãy chọn nhóm dịch vụ mà bạn đang quan tâm.**\n\n' +
                '🤖 **Hệ thống bot sẽ tự động hiển thị bảng giá chi tiết ngay lập tức!**'
            )
            .setColor('#2b2d31')
            .setFooter({ text: `Vexo Store • Yêu cầu bởi ${message.author.username}` });

        const selectMenu = new StringSelectMenuBuilder()
            .setCustomId('shop_menu')
            .setPlaceholder('Chọn nhóm sản phẩm...')
            .addOptions(
                new StringSelectMenuOptionBuilder().setLabel('Discord Accounts').setValue('discord_co').setDescription('Các loại Discord Accounts Cổ').setEmoji('📁'),
                new StringSelectMenuOptionBuilder().setLabel('Discord Accounts Badge Cổ').setValue('discord_badge').setDescription('Các loại Discord Accounts Badge Cổ').setEmoji('👑'),
                new StringSelectMenuOptionBuilder().setLabel('Bút server').setValue('boost_server').setDescription('Boost Server').setEmoji('🔮'),
                new StringSelectMenuOptionBuilder().setLabel('Buff Member').setValue('buff_mem').setDescription('Buff Member').setEmoji('👥'),
                new StringSelectMenuOptionBuilder().setLabel('CapCut Pro').setValue('capcut').setDescription('Tài khoản CapCut Pro').setEmoji('🎬'),
                new StringSelectMenuOptionBuilder().setLabel('Netflix').setValue('netflix').setDescription('Tài khoản Netflix').setEmoji('🍿'),
                new StringSelectMenuOptionBuilder().setLabel('YouTube Premium').setValue('youtube').setDescription('Tài khoản YouTube Premium').setEmoji('📺'),
                new StringSelectMenuOptionBuilder().setLabel('Spotify Premium').setValue('spotify').setDescription('Tài khoản Spotify Premium').setEmoji('🎵'),
                new StringSelectMenuOptionBuilder().setLabel('LOCKET GOLD VĨNH VIỄN').setValue('locket').setDescription('LOCKET GOLD VĨNH VIỄN').setEmoji('💛'),
                new StringSelectMenuOptionBuilder().setLabel('VIDEOSTAR PRO').setValue('videostar').setDescription('VIDEOSTAR PRO 1 NĂM').setEmoji('⭐')
            );

        const row = new ActionRowBuilder().addComponents(selectMenu);

        await message.channel.send({ embeds: [mainEmbed], components: [row] });
    }
});

// Xử lý khi chọn menu thả xuống
client.on('interactionCreate', async (interaction) => {
    if (!interaction.isStringSelectMenu()) return;

    if (interaction.customId === 'shop_menu') {
        const value = interaction.values[0];
        const product = BANG_GIA[value];

        if (product) {
            const priceEmbed = new EmbedBuilder()
                .setTitle(product.title)
                .setDescription(product.desc)
                .setColor('#2b2d31');

            if (interaction.guild?.iconURL()) {
                priceEmbed.setThumbnail(interaction.guild.iconURL());
            }

            priceEmbed.setFooter({ text: 'Vexo Store • Hỗ trợ 24/7' });

            await interaction.reply({ embeds: [priceEmbed], ephemeral: true });
        }
    }
});

// Đăng nhập bot bằng token lấy từ file .env
client.login(process.env.DISCORD_TOKEN);