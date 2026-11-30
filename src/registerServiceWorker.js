/**
 * Đăng ký Service Worker cho Nihongo Master PWA
 * - Ở môi trường DEV (localhost): Tự động gỡ bỏ Service Worker và dọn cache để Vite HMR cập nhật code tức thì.
 * - Ở môi trường PROD: Đăng ký Service Worker để ứng dụng chạy 100% Offline PWA.
 */
export function registerServiceWorker() {
  if (typeof window === 'undefined') return;

  // 1. Trong môi trường phát triển (Development / Localhost):
  // Hủy toàn bộ Service Worker cũ và xóa Cache Storage để tránh việc phải F5/tải lại trang thủ công
  if (import.meta.env.DEV) {
    if ('serviceWorker' in navigator) {
      const cleanupDevServiceWorkers = async () => {
        try {
          const registrations = await navigator.serviceWorker.getRegistrations();
          const hadOldController = Boolean(navigator.serviceWorker.controller);

          await Promise.all(
            registrations.map(async (reg) => {
              await reg.unregister();
              console.log('[PWA DEV] Đã gỡ Service Worker để hỗ trợ cập nhật code tức thì (Zero Cache):', reg.scope);
            })
          );

          if ('caches' in window) {
            const keys = await caches.keys();
            await Promise.all(keys.map((key) => caches.delete(key)));
          }

          if (hadOldController) {
            const reloadFlag = sessionStorage.getItem('nihongo_sw_dev_reloaded');
            if (!reloadFlag) {
              sessionStorage.setItem('nihongo_sw_dev_reloaded', '1');
              console.log('[PWA DEV] Đang tự động giải phóng trang khỏi cache cũ...');
              window.location.reload();
            }
          } else {
            sessionStorage.removeItem('nihongo_sw_dev_reloaded');
          }
        } catch (err) {
          console.warn('[PWA DEV] Lỗi dọn dẹp Service Worker:', err);
        }
      };

      cleanupDevServiceWorkers();
    }
    return;
  }

  // 2. Chỉ kích hoạt Service Worker ở môi trường Production (sau khi build deploy)
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      const swUrl = `${import.meta.env.BASE_URL}sw.js`;
      const hadController = Boolean(navigator.serviceWorker.controller);
      let isRefreshing = false;

      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (hadController && !isRefreshing) {
          isRefreshing = true;
          window.location.reload();
        }
      });

      navigator.serviceWorker
        .register(swUrl)
        .then((reg) => {
          console.log('[PWA] ServiceWorker đăng ký thành công với scope:', reg.scope);
          reg.addEventListener('updatefound', () => {
            const newWorker = reg.installing;
            if (!newWorker) return;
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                console.log('[PWA] Đã sẵn sàng phiên bản cập nhật mới.');
              }
            });
          });
        })
        .catch((err) => {
          console.warn('[PWA] ServiceWorker đăng ký chưa hoàn tất:', err);
        });
    });
  }
}
