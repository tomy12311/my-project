function App() {
  const products = [
    {
      title: 'Захиалгат хайрцаг',
      description:
        'Таны брэндийн онцлогт тохирсон чанартай, гоёмсог загвар бүхий хайрцаг.',
      icon: '▣',
    },
    {
      title: 'Цаасан уут',
      description:
        'Байгальд ээлтэй материал ашиглан таны брэндийн нэр, лого бүхий цаасан уут.',
      icon: '◫',
    },
    {
      title: 'Хүнсний сав баглаа боодол',
      description:
        'Хүнс, ундаа болон бусад бүтээгдэхүүнд зориулсан аюулгүй, загварлаг савлагаа.',
      icon: '◇',
    },
  ]

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#f7f4ef',
        color: '#171717',
        fontFamily: 'Arial, Helvetica, sans-serif',
      }}
    >
      {/* HEADER */}
      <header
        style={{
          height: '78px',
          padding: '0 7%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid #dedad4',
          backgroundColor: '#f7f4ef',
          position: 'sticky',
          top: 0,
          zIndex: 10,
        }}
      >
        <div
          style={{
            fontSize: '25px',
            fontWeight: 900,
            letterSpacing: '-1px',
          }}
        >
          PACK<span style={{ color: '#b46b35' }}>PRO</span>
        </div>

        <nav
          style={{
            display: 'flex',
            gap: '34px',
            fontSize: '14px',
            fontWeight: 600,
          }}
        >
          <a
            href="#home"
            style={{
              color: '#171717',
              textDecoration: 'none',
            }}
          >
            Нүүр
          </a>

          <a
            href="#products"
            style={{
              color: '#171717',
              textDecoration: 'none',
            }}
          >
            Бүтээгдэхүүн
          </a>

          <a
            href="#about"
            style={{
              color: '#171717',
              textDecoration: 'none',
            }}
          >
            Бидний тухай
          </a>

          <a
            href="#contact"
            style={{
              color: '#171717',
              textDecoration: 'none',
            }}
          >
            Холбоо барих
          </a>
        </nav>

        <button
          type="button"
          style={{
            backgroundColor: '#171717',
            color: '#fff',
            border: 'none',
            padding: '12px 23px',
            borderRadius: '30px',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Үнийн санал авах
        </button>
      </header>

      <main>
        {/* HERO */}
        <section
          id="home"
          style={{
            minHeight: 'calc(100vh - 78px)',
            padding: '70px 7%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '60px',
            boxSizing: 'border-box',
          }}
        >
          <div style={{ maxWidth: '650px' }}>
            <div
              style={{
                display: 'inline-block',
                backgroundColor: '#ead8c7',
                color: '#9a592c',
                padding: '9px 15px',
                borderRadius: '30px',
                fontSize: '12px',
                fontWeight: 800,
                letterSpacing: '1.5px',
                marginBottom: '20px',
              }}
            >
              ЧАНАРТАЙ САВ БАГЛАА БООДЛЫН ШИЙДЭЛ
            </div>

            <h1
              style={{
                fontSize: 'clamp(48px, 6vw, 76px)',
                lineHeight: 0.98,
                letterSpacing: '-3px',
                margin: '10px 0 25px',
                fontWeight: 900,
              }}
            >
              Таны брэндийг{' '}
              <span style={{ color: '#b46b35' }}>
                онцлох савлагаа.
              </span>
            </h1>

            <p
              style={{
                color: '#666',
                fontSize: '18px',
                lineHeight: 1.7,
                maxWidth: '540px',
                marginBottom: '30px',
              }}
            >
              Бид таны бүтээгдэхүүнийг хамгаалж, брэндийн үнэ цэнийг
              нэмэгдүүлэх орчин үеийн, чанартай, захиалгат сав баглаа
              боодлын шийдлийг бүтээнэ.
            </p>

            <div
              style={{
                display: 'flex',
                gap: '15px',
                flexWrap: 'wrap',
              }}
            >
              <button
                type="button"
                style={{
                  backgroundColor: '#b46b35',
                  color: '#fff',
                  border: 'none',
                  padding: '16px 27px',
                  borderRadius: '30px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  fontSize: '15px',
                }}
              >
                Бүтээгдэхүүн үзэх →
              </button>

              <button
                type="button"
                style={{
                  backgroundColor: 'transparent',
                  color: '#171717',
                  border: '1px solid #bbb',
                  padding: '16px 27px',
                  borderRadius: '30px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  fontSize: '15px',
                }}
              >
                Дэлгэрэнгүй
              </button>
            </div>

            {/* STATS */}
            <div
              style={{
                display: 'flex',
                gap: '45px',
                marginTop: '55px',
                flexWrap: 'wrap',
              }}
            >
              <div>
                <strong style={{ fontSize: '28px' }}>10+</strong>

                <p
                  style={{
                    color: '#777',
                    margin: '5px 0 0',
                  }}
                >
                  Жилийн туршлага
                </p>
              </div>

              <div>
                <strong style={{ fontSize: '28px' }}>500+</strong>

                <p
                  style={{
                    color: '#777',
                    margin: '5px 0 0',
                  }}
                >
                  Харилцагч
                </p>
              </div>

              <div>
                <strong style={{ fontSize: '28px' }}>100%</strong>

                <p
                  style={{
                    color: '#777',
                    margin: '5px 0 0',
                  }}
                >
                  Захиалгат шийдэл
                </p>
              </div>
            </div>
          </div>

          {/* PACKAGING VISUAL */}
          <div
            style={{
              width: '45%',
              minWidth: '400px',
              height: '500px',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Background circle */}
            <div
              style={{
                width: '390px',
                height: '390px',
                borderRadius: '50%',
                backgroundColor: '#e7d4c0',
                position: 'absolute',
              }}
            />

            {/* Main Box */}
            <div
              style={{
                width: '250px',
                height: '190px',
                backgroundColor: '#b46b35',
                position: 'absolute',
                transform: 'rotate(-7deg)',
                boxShadow: '25px 30px 40px rgba(0,0,0,0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontWeight: 900,
                fontSize: '30px',
                letterSpacing: '2px',
              }}
            >
              PACKPRO
            </div>

            {/* Small Box */}
            <div
              style={{
                width: '150px',
                height: '110px',
                backgroundColor: '#d8b995',
                position: 'absolute',
                right: '5%',
                bottom: '70px',
                transform: 'rotate(10deg)',
                boxShadow: '15px 20px 30px rgba(0,0,0,0.12)',
              }}
            />

            {/* Paper Bag */}
            <div
              style={{
                width: '120px',
                height: '160px',
                backgroundColor: '#fffaf2',
                border: '2px solid #d4c7b8',
                position: 'absolute',
                left: '5%',
                bottom: '75px',
                transform: 'rotate(-10deg)',
                boxShadow: '10px 20px 25px rgba(0,0,0,0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#b46b35',
                fontWeight: 800,
                fontSize: '16px',
                textAlign: 'center',
              }}
            >
              ТАНЫ
              <br />
              БРЭНД
            </div>
          </div>
        </section>

        {/* PRODUCTS */}
        <section
          id="products"
          style={{
            padding: '100px 7%',
            backgroundColor: '#fff',
          }}
        >
          <div
            style={{
              textAlign: 'center',
              marginBottom: '55px',
            }}
          >
            <p
              style={{
                color: '#b46b35',
                fontWeight: 800,
                letterSpacing: '2px',
                fontSize: '13px',
              }}
            >
              БИДНИЙ ҮЙЛЧИЛГЭЭ
            </p>

            <h2
              style={{
                fontSize: '48px',
                margin: '12px 0',
                letterSpacing: '-2px',
              }}
            >
              Таны брэндэд зориулсан савлагаа
            </h2>

            <p
              style={{
                color: '#777',
                fontSize: '17px',
              }}
            >
              Энгийн савлагаанаас эхлээд бүрэн захиалгат шийдэл хүртэл.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '25px',
            }}
          >
            {products.map((product) => (
              <div
                key={product.title}
                style={{
                  padding: '35px',
                  border: '1px solid #e2ddd6',
                  borderRadius: '18px',
                  backgroundColor: '#faf8f4',
                }}
              >
                <div
                  style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '15px',
                    backgroundColor: '#ead8c7',
                    color: '#a45d2e',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '28px',
                    marginBottom: '25px',
                  }}
                >
                  {product.icon}
                </div>

                <h3
                  style={{
                    fontSize: '23px',
                    marginBottom: '12px',
                  }}
                >
                  {product.title}
                </h3>

                <p
                  style={{
                    color: '#777',
                    lineHeight: 1.7,
                    margin: 0,
                  }}
                >
                  {product.description}
                </p>

                <div
                  style={{
                    color: '#b46b35',
                    fontWeight: 800,
                    marginTop: '25px',
                  }}
                >
                  Дэлгэрэнгүй үзэх →
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ABOUT */}
        <section
          id="about"
          style={{
            padding: '100px 7%',
            display: 'flex',
            alignItems: 'center',
            gap: '80px',
          }}
        >
          <div
            style={{
              flex: 1,
              height: '430px',
              backgroundColor: '#171717',
              borderRadius: '25px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontSize: '50px',
              fontWeight: 900,
            }}
          >
            PACK
            <span style={{ color: '#b46b35' }}>PRO</span>
          </div>

          <div style={{ flex: 1 }}>
            <p
              style={{
                color: '#b46b35',
                fontWeight: 800,
                letterSpacing: '2px',
              }}
            >
              ЯАГААД PACKPRO?
            </p>

            <h2
              style={{
                fontSize: '48px',
                lineHeight: 1.05,
                margin: '15px 0 25px',
                letterSpacing: '-2px',
              }}
            >
              Бид таны санааг
              <br />
              савлагаа болгоно.
            </h2>

            <p
              style={{
                color: '#666',
                fontSize: '17px',
                lineHeight: 1.8,
              }}
            >
              Сайн савлагаа бол зөвхөн хайрцаг биш. Энэ бол таны
              бүтээгдэхүүнийг хэрэглэгчидтэй холбох анхны сэтгэгдэл юм.
              Бид чанартай материал, орчин үеийн дизайн болон найдвартай
              үйлдвэрлэлийг хослуулан таны брэндэд тохирсон савлагааг
              бүтээнэ.
            </p>

            <button
              type="button"
              style={{
                marginTop: '15px',
                backgroundColor: '#171717',
                color: '#fff',
                border: 'none',
                padding: '15px 25px',
                borderRadius: '30px',
                fontWeight: 700,
              }}
            >
              Бидний тухай →
            </button>
          </div>
        </section>

        {/* CTA */}
        <section
          id="contact"
          style={{
            margin: '30px 7% 80px',
            padding: '70px',
            borderRadius: '25px',
            backgroundColor: '#b46b35',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '30px',
          }}
        >
          <div>
            <h2
              style={{
                fontSize: '45px',
                margin: 0,
                letterSpacing: '-2px',
              }}
            >
              Таны брэндэд савлагаа хэрэгтэй юу?
            </h2>

            <p
              style={{
                opacity: 0.85,
                fontSize: '17px',
                marginTop: '15px',
              }}
            >
              Хэрэгцээгээ бидэнд хэлээрэй. Бид танд тохирох шийдлийг
              санал болгоно.
            </p>
          </div>

          <button
            type="button"
            style={{
              backgroundColor: '#fff',
              color: '#171717',
              border: 'none',
              padding: '17px 28px',
              borderRadius: '30px',
              fontWeight: 800,
              whiteSpace: 'nowrap',
            }}
          >
            Үнийн санал авах →
          </button>
        </section>
      </main>

      {/* FOOTER */}
      <footer
        style={{
          padding: '35px 7%',
          borderTop: '1px solid #ddd',
          display: 'flex',
          justifyContent: 'space-between',
          color: '#777',
          fontSize: '14px',
        }}
      >
        <div>
          © 2026{' '}
          <strong style={{ color: '#171717' }}>
            PACKPRO
          </strong>
          . Бүх эрх хуулиар хамгаалагдсан.
        </div>

        <div>Чанартай сав баглаа боодлын шийдэл</div>
      </footer>
    </div>
  )
}

export default App
