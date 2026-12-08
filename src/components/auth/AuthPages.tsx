"use client";

// Trang /dang-nhap và /dang-ky (Shan 08/12/2026: "theo phong cách Cờ Lau"): thư cuộn giấy dó treo giữa nền gỗ tối,
// trên đó là dòng đăng nhập Google/GitHub, form tên đăng nhập + mật khẩu, lối sang trang kia và lối chơi khách.
// Đăng nhập xong về /game (chuyển trong ứng dụng nên trạng thái đồng bộ ở src/lib/cloud.ts còn nguyên, hộp hỏi
// giữ bản nào hiện ở màn đầu nếu cần).

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { getCloudState, startCloud, subscribeCloud, type CloudState, type MailSent, type Provider } from "@/lib/cloud";
import { ButtonLink, Callout, Divider, HangingScroll, Screen } from "@/components/ui";
import { PasswordForm } from "./PasswordForm";
import { PROVIDER_NAME, ProviderLogo } from "./ProviderLogo";

type Mode = "login" | "register";

export const useCloud = (): CloudState => useSyncExternalStore(subscribeCloud, getCloudState, getCloudState);

export const LINK = "font-semibold text-accent-text underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

const COPY: Record<Mode, { title: string; subtitle: string; divider: string; dividerAlone: string }> = {
  login: {
    title: "Đăng nhập",
    subtitle: "Mở lại cuốn Sơn Hà Lục bạn đang viết dở. Bản lưu theo bạn sang mọi máy.",
    divider: "hoặc dùng tên đăng nhập",
    dividerAlone: "Dùng tên đăng nhập",
  },
  register: {
    title: "Đăng ký",
    subtitle: "Ghi tên vào sổ để giữ bản lưu lâu dài. Bản đang chơi trên máy này được giữ nguyên.",
    divider: "hoặc tự đặt tên đăng nhập",
    dividerAlone: "Tự đặt tên đăng nhập",
  },
};

/** Hộp thư giả khi chạy thử (dev/e2e): đường dẫn trong thư hiện thẳng trên trang. */
export function DevLink({ href }: { href: string }) {
  return (
    <Callout title="Hộp thư thử (chỉ khi chạy thử)">
      <a href={href} className={LINK} data-testid="dev-mail-link">
        Mở đường dẫn trong thư
      </a>
    </Callout>
  );
}

/** Mỗi nhà cung cấp một dòng trên giấy: dấu tròn, tên, một câu nhỏ, mũi tên. */
function ProviderRows({ providers, verb }: { providers: readonly Provider[]; verb: string }) {
  if (!providers.length) return null;
  return (
    <ul className="border-t border-dashed border-line/40">
      {providers.map((p) => (
        <li key={p}>
          {/* Chuyển hẳn trang sang nhà cung cấp; xong quay về /game. */}
          <a
            href={`/api/auth/${p}`}
            className="flex min-h-13 items-center gap-3 border-b border-dashed border-line/40 px-1.5 py-1.5 transition-colors hover:bg-ink/5 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus motion-reduce:transition-none"
          >
            <span aria-hidden="true" className="grid size-9 flex-none place-items-center rounded-full border border-line/40 bg-raised/80 text-ink shadow-[inset_0_-2px_3px_rgb(31_26_20/0.15)]">
              <ProviderLogo provider={p} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-bold">{verb} bằng {PROVIDER_NAME[p]}</span>
              <span className="block text-sm text-muted italic">Lần đầu thì tự tạo tài khoản bằng {PROVIDER_NAME[p]}</span>
            </span>
            <span aria-hidden="true" className="text-xl text-muted">
              ›
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function Body({ mode, cloud }: { mode: Mode; cloud: CloudState }) {
  const router = useRouter();
  const [oauthError] = useState(() => typeof window !== "undefined" && new URLSearchParams(window.location.search).get("loi") === "oauth");
  const copy = COPY[mode];
  const [mailSent, setMailSent] = useState<MailSent | null>(null);

  if (cloud.status === "loading")
    return (
      <p className="mt-5 text-muted" role="status">
        Đang mở sổ…
      </p>
    );

  if (cloud.status === "off")
    return (
      <div className="mt-5 flex flex-col gap-4">
        <p>Máy chủ chưa mở tài khoản. Bạn vẫn chơi được, bản lưu nằm trong trình duyệt này.</p>
        <ButtonLink href="/game" size="lg" block>
          Vào chơi
        </ButtonLink>
      </div>
    );

  if (cloud.account && mailSent)
    return (
      <div className="mt-5 flex flex-col gap-4" data-testid="register-mail-sent">
        <p role="status">
          Đã tạo tài khoản <span className="font-bold">{cloud.account.name}</span>. Thư xác nhận email đang trên đường tới: bấm đường dẫn trong thư (dùng được
          24 giờ) thì email mới được lưu để lấy lại mật khẩu. Xem cả hộp thư rác.
        </p>
        {mailSent.devLink && <DevLink href={mailSent.devLink} />}
        <ButtonLink href="/game" size="lg" block>
          Vào chơi
        </ButtonLink>
      </div>
    );

  if (cloud.account)
    return (
      <div className="mt-5 flex flex-col gap-4" data-testid="already-in">
        <p>
          Bạn đang đăng nhập là <span className="font-bold">{cloud.account.name}</span>.
        </p>
        <ButtonLink href="/game" size="lg" block>
          Vào chơi
        </ButtonLink>
      </div>
    );

  return (
    <div className="mt-5 flex flex-col gap-4">
      {oauthError && <Callout>Đăng nhập bằng Google/GitHub chưa thành. Hãy thử lại.</Callout>}
      <ProviderRows providers={cloud.providers} verb={copy.title} />
      <Divider>{cloud.providers.length ? copy.divider : copy.dividerAlone}</Divider>
      <PasswordForm
        mode={mode}
        block
        withEmail={cloud.passwordReset}
        onDone={(mail) => (mail?.sent ? setMailSent(mail) : router.replace("/game"))}
      />
      {mode === "login" && cloud.passwordReset && (
        <p className="-mt-1 text-right text-sm">
          <Link href="/quen-mat-khau" className={LINK}>
            Quên mật khẩu?
          </Link>
        </p>
      )}
      {mode === "register" && (
        <p className="text-sm text-muted">
          {cloud.passwordReset
            ? "Không ghi email thì quên mật khẩu là không lấy lại được: hãy nhớ kỹ, hoặc thêm email, liên kết Google/GitHub sau khi vào."
            : "Chưa có cách lấy lại mật khẩu: hãy nhớ kỹ, hoặc liên kết thêm Google/GitHub sau khi vào."}
        </p>
      )}
      <p className="text-center text-sm">
        {mode === "login" ? (
          <>
            Chưa có tài khoản?{" "}
            <Link href="/dang-ky" className={LINK}>
              Đăng ký
            </Link>
          </>
        ) : (
          <>
            Đã có tài khoản?{" "}
            <Link href="/dang-nhap" className={LINK}>
              Đăng nhập
            </Link>
          </>
        )}
      </p>
      {mode === "login" && (
        <>
          <Divider>hoặc</Divider>
          <ButtonLink href="/game" variant="secondary" block>
            Chơi không cần tài khoản
          </ButtonLink>
          <p className="text-center text-xs leading-relaxed text-muted">
            Chơi khách thì bản lưu chỉ nằm trong trình duyệt này, xóa dữ liệu trình duyệt là mất. Đăng ký sau vẫn giữ được bản đang chơi.
          </p>
        </>
      )}
    </div>
  );
}

/** Trang đăng nhập hoặc đăng ký: thư cuộn giữa nền gỗ, lối về trang đầu ở dưới. */
export function AuthPage({ mode }: { mode: Mode }) {
  const cloud = useCloud();
  useEffect(() => {
    void startCloud();
  }, []);
  return (
    <Screen width="normal" className="items-center gap-4 py-6 sm:py-10" data-testid={`${mode}-page`}>
      <HangingScroll title={COPY[mode].title} subtitle={COPY[mode].subtitle}>
        <Body mode={mode} cloud={cloud} />
      </HangingScroll>
      <ButtonLink href="/" variant="quiet" className="text-sm">
        Về trang đầu
      </ButtonLink>
    </Screen>
  );
}
