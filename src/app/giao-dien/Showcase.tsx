"use client";

import { useState } from "react";
import {
  Actions,
  ActionSelect,
  Badge,
  Button,
  ButtonLink,
  Callout,
  Card,
  ChoiceCard,
  Dialog,
  Divider,
  HangingScroll,
  IconButton,
  Screen,
  ScreenHeader,
  Seal,
  Section,
  SelectField,
  Tabs,
  TextField,
  type Scene,
} from "@/components/ui";

const SWATCHES = [
  ["surface", "bg-surface"],
  ["raised", "bg-raised"],
  ["ink", "bg-ink"],
  ["muted", "bg-muted"],
  ["heading", "bg-heading"],
  ["line", "bg-line"],
  ["accent", "bg-accent"],
  ["accent-text", "bg-accent-text"],
  ["gold", "bg-gold"],
] as const;

export default function Showcase() {
  const [scene, setScene] = useState<Scene>("go");
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<"a" | "b">("a");
  const [name, setName] = useState("");
  const [picked, setPicked] = useState("normal");
  const [log, setLog] = useState("Chưa chọn gì.");

  return (
    <Screen scene={scene} width="wide" data-testid="showcase">
      <ScreenHeader
        eyebrow="src/components/ui"
        title="Bộ giao diện Sơn Hà Lục"
        meta={
          <Button variant="secondary" onClick={() => setScene(scene === "go" ? "giay" : "go")} data-testid="toggle-scene">
            Đổi sang nền {scene === "go" ? "giấy" : "gỗ"}
          </Button>
        }
      >
        <p className="text-muted">Mọi màn ngoài trận dùng các component dưới đây. Màu đi qua token ngữ nghĩa nên cùng một component chạy được trên nền gỗ tối (mặc định, theo chất nền Cờ Lau) và nền giấy (bàn cờ).</p>
      </ScreenHeader>

      <Section title="Màu (token)">
        <ul className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-9">
          {SWATCHES.map(([n, cls]) => (
            <li key={n} className="flex flex-col gap-1 text-sm">
              <span className={`h-12 rounded border border-line/40 ${cls}`} />
              <code className="text-muted">{n}</code>
            </li>
          ))}
        </ul>
      </Section>

      <div className="grid gap-6 lg:grid-cols-2">
        <Section title="Nút">
          <Actions>
            <Button>Chính</Button>
            <Button variant="secondary">Phụ</Button>
            <Button variant="quiet">Liên kết phụ</Button>
            <Button disabled>Đang khoá</Button>
          </Actions>
          <Actions>
            <Button size="lg">Chơi ngay</Button>
            <ButtonLink href="/" variant="secondary" size="lg">
              Về trang đầu
            </ButtonLink>
            <IconButton label="Phóng to">+</IconButton>
            <IconButton label="Thu nhỏ">−</IconButton>
          </Actions>
        </Section>

        <Section title="Nhãn, ấn, ghi chú">
          <Actions>
            <Badge>NPC</Badge>
            <Badge tone="accent">Đã thắng · 3/4 nhiệm vụ</Badge>
            <Badge tone="gold">Cấp 5</Badge>
            <Seal>I</Seal>
            <Seal>X</Seal>
          </Actions>
          <Callout title="Ghi chú lịch sử">Năm 938, Ngô Quyền cho đóng cọc ở cửa sông Bạch Đằng, nhử thuyền Nam Hán vào lúc nước triều lên.</Callout>
        </Section>

        <Section title="Thẻ lựa chọn">
          <ul className="flex flex-col gap-3">
            {[
              ["easy", "Dễ", "Địch yếu hơn và ít dồn đánh."],
              ["normal", "Bình thường", "Địch đánh theo đúng thiết kế."],
              ["hard", "Khó", "Địch mạnh hơn, nhắm chủ tướng."],
            ].map(([v, t, d]) => (
              <li key={v}>
                <ChoiceCard title={t} description={d} selected={picked === v} onClick={() => setPicked(v!)} />
              </li>
            ))}
            <li>
              <ChoiceCard title="Ch.12: Hoa Lư" status={<span className="text-sm text-muted">Thắng chương trước để mở</span>} disabled />
            </li>
          </ul>
        </Section>

        <Section title="Thư cuộn treo (trang đăng nhập)">
          <HangingScroll titleAs="h3" title="Tiêu đề" subtitle="Một câu đề nghiêng như lời đề thư.">
            <div className="mt-5 flex flex-col gap-3">
              <TextField label="Tên đăng nhập" />
              <Button block>Nút chính</Button>
              <Divider>hoặc</Divider>
              <Button variant="secondary" block>
                Nút phụ trên giấy
              </Button>
            </div>
          </HangingScroll>
        </Section>

        <Section title="Ô nhập và ô chọn">
          <TextField label="Tên người chơi" hint="Tối đa 24 ký tự." value={name} onChange={(e) => setName(e.target.value)} />
          <TextField label="Mật khẩu" type="password" error="Mật khẩu từ 8 đến 128 ký tự." defaultValue="123" />
          <SelectField
            inline
            label="Ô 1"
            defaultValue="b"
            options={[
              { value: "a", label: "Ngô Xương Ngập · Cấp 3" },
              { value: "b", label: "Dương Tam Kha · Cấp 2" },
            ]}
          />
          <ActionSelect
            label="Đổi vũ khí"
            placeholder="Đổi vũ khí…"
            options={[
              { value: "giao", label: "Giáo sắt (bền 20/20)" },
              { value: "kiem", label: "Kiếm (bền 12/25)" },
            ]}
            onPick={(v) => setLog(`Đã chọn: ${v}`)}
          />
          <p className="text-sm text-muted" aria-live="polite">
            {log}
          </p>
        </Section>

        <Section title="Thẻ và khối có khung">
          <Card className="flex flex-col gap-1">
            <span className="font-semibold">
              Ngô Quyền <span className="font-normal text-muted">· Tiết độ sứ · Cấp 4 · EXP 30/100</span>
            </span>
            <span className="text-sm text-muted">HP 24 · Công 8 · Thủ 6 · Tốc 7</span>
          </Card>
          <Section title="Trận đang dở" boxed tone="accent" level={3}>
            <p className="text-sm">Ch.3 · đang ở lượt 5.</p>
          </Section>
        </Section>

        <Section title="Tab và hộp thoại">
          <Tabs
            label="Ví dụ tab"
            value={tab}
            onChange={setTab}
            tabs={[
              { value: "a", label: "Đăng nhập" },
              { value: "b", label: "Tạo tài khoản" },
            ]}
          >
            <p className="text-sm text-muted">{tab === "a" ? "Nội dung tab Đăng nhập." : "Nội dung tab Tạo tài khoản."}</p>
          </Tabs>
          <Button variant="secondary" className="self-start" onClick={() => setOpen(true)} data-testid="open-dialog">
            Mở hộp thoại
          </Button>
          <Dialog
            open={open}
            title="Giữ bản lưu nào?"
            onClose={() => setOpen(false)}
            data-testid="demo-dialog"
            actions={
              <>
                <Button onClick={() => setOpen(false)}>Giữ bản trên máy này</Button>
                <Button variant="secondary" onClick={() => setOpen(false)}>
                  Huỷ
                </Button>
              </>
            }
          >
            <p>Esc hoặc bấm ra ngoài để đóng. Tiêu điểm nằm trong hộp cho tới khi đóng.</p>
          </Dialog>
        </Section>
      </div>
    </Screen>
  );
}
