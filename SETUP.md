# 哥特日记 - Supabase 配置指南

## 一、创建 Supabase 项目

1. 访问 [Supabase](https://supabase.com) 并登录
2. 点击 "New Project" 创建新项目
3. 填写项目名称和数据库密码
4. 选择离你最近的区域
5. 等待项目创建完成(约2分钟)

## 二、创建数据库表

1. 进入项目后,点击左侧 "SQL Editor"
2. 点击 "New Query"
3. 复制并执行以下 SQL:

```sql
-- 创建 moments 表
CREATE TABLE moments (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    date DATE NOT NULL,
    image_url TEXT,
    note TEXT
);

-- 设置行级安全策略(RLS)
ALTER TABLE moments ENABLE ROW LEVEL SECURITY;

-- 允许所有人插入记录
CREATE POLICY "Allow insert for all users" ON moments
    FOR INSERT
    TO public
    WITH CHECK (true);

-- 允许所有人查看记录
CREATE POLICY "Allow select for all users" ON moments
    FOR SELECT
    TO public
    USING (true);
```

## 三、创建 Storage 桶

1. 点击左侧 "Storage"
2. 点击 "New bucket"
3. 创建名为 `photos` 的桶
4. 设置为公开读取:
   - 点击 `photos` 桶
   - 点击 "Policies"
   - 添加策略:
     - Name: `Allow public access`
     - Allowed operations: `SELECT`
     - Policy definition: `true` (允许所有人读取)

5. 允许上传:
   - 添加另一个策略:
     - Name: `Allow upload for all users`
     - Allowed operations: `INSERT`
     - Policy definition: `true`

## 四、获取 API 密钥

1. 点击左侧 "Settings" (齿轮图标)
2. 点击 "API"
3. 复制以下信息:
   - **Project URL**: 这是你的 `SUPABASE_URL`
   - **anon public**: 这是你的 `SUPABASE_ANON_KEY`

## 五、配置应用

打开 `app.js` 文件,找到顶部的配置部分:

```javascript
const SUPABASE_URL = 'YOUR_SUPABASE_URL';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';
```

替换为你刚才复制的值:

```javascript
const SUPABASE_URL = 'https://你的项目ID.supabase.co';
const SUPABASE_ANON_KEY = '你的anon密钥';
```

## 六、部署应用

### 方式1: 本地运行
直接用浏览器打开 `index.html` 文件即可

### 方式2: 部署到 Vercel/Netlify
1. 将整个项目上传到 GitHub
2. 在 Vercel 或 Netlify 导入项目
3. 自动部署完成

### 方式3: 部署到 Supabase
1. 点击左侧 "Storage"
2. 创建一个新桶(如 `website`)
3. 上传所有文件(index.html, styles.css, app.js)
4. 设置桶为公开读取
5. 访问提供的 URL

## 七、测试功能

1. 打开应用,应该看到欢迎页
2. 等待金句加载(或显示兜底文案)
3. 点击"进入记录"
4. 选择日期、上传图片、填写感悟
5. 点击"铭刻此刻"
6. 查看夸夸弹窗
7. 切换到"回廊"查看历史记录

## 八、常见问题

### Q: 图片上传失败?
A: 检查 Storage 桶的权限设置,确保允许公开读取和插入

### Q: 数据保存失败?
A: 检查数据库表的 RLS 策略是否正确设置

### Q: 金句加载失败?
A: API 可能暂时不可用,会显示兜底文案,不影响使用

### Q: 跨域错误?
A: Supabase 默认允许所有域名访问,如仍有问题,检查项目设置

## 九、安全建议

1. **不要** 在代码中暴露 `service_role` 密钥
2. 使用 `anon` 密钥是安全的,因为它有 RLS 保护
3. 如需用户认证,可以集成 Supabase Auth
4. 定期检查数据库和 Storage 的使用量

## 十、扩展功能

你可以考虑添加:
- 用户认证系统(Supabase Auth)
- 数据导出功能
- 统计图表
- 深色/浅色主题切换
- PWA 支持(离线使用)

---

配置完成后,你的哥特日记就可以正常使用了!
