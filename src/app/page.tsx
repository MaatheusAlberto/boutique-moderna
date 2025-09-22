import { desc } from "drizzle-orm";
import Image from "next/image";
import Link from "next/link";

import CategorySelector from "@/components/common/category-selector";
import Footer from "@/components/common/footer";
import { Header } from "@/components/common/header";
import { ProductList } from "@/components/common/product-list";
import { Button } from "@/components/ui/button";
import { db } from "@/db";
import { productTable } from "@/db/schema";

export default async function Home() {
  const products = await db.query.productTable.findMany({
    with: {
      variants: true,
    },
  });
  const newlyCreatedProducts = await db.query.productTable.findMany({
    orderBy: [desc(productTable.createdAt)],
    with: {
      variants: true,
    },
  });
  const categories = await db.query.categoryTable.findMany({});

  return (
    <>
      <Header categories={categories} />
      <main className="mx-auto max-w-7xl">
        <div className="space-y-8 lg:space-y-16">
          <section className="relative px-5 lg:px-8">
            <div className="relative overflow-hidden rounded-lg lg:h-[500px] lg:rounded-3xl xl:h-[600px]">
              <Image
                src="/banner-01.png"
                alt="Coleção de moda moderna"
                height={0}
                width={0}
                sizes="100vw"
                className="h-auto w-full object-cover lg:h-full"
              />
              <div className="absolute inset-0 bg-black/20 lg:bg-black/30" />
              <div className="absolute inset-0 flex items-center justify-center lg:justify-start lg:pl-16">
                <div className="text-center text-white lg:text-left">
                  <h1 className="mb-4 text-2xl font-bold lg:mb-6 lg:text-5xl">
                    Descubra o seu estilo
                  </h1>
                  <p className="mb-6 text-sm opacity-90 lg:mb-8 lg:text-lg">
                    Encontre as últimas tendências da moda em nossa coleção
                    exclusiva
                  </p>
                  <Button
                    asChild
                    size="lg"
                    className="bg-white text-black hover:bg-gray-100 lg:px-8 lg:py-4 lg:text-base"
                  >
                    <Link href="#produtos-destaque">Explorar Coleção</Link>
                  </Button>
                </div>
              </div>
            </div>
          </section>

          <section id="produtos-destaque">
            <ProductList products={products} title="Produtos em destaque" />
          </section>

          <section className="px-5 lg:px-8">
            <div className="text-center lg:mb-8">
              <h2 className="mb-2 text-xl font-semibold lg:text-2xl">
                Explore por Categoria
              </h2>
              <p className="text-muted-foreground text-sm lg:text-base">
                Encontre exatamente o que você procura
              </p>
            </div>
            <CategorySelector categories={categories} />
          </section>

          <section className="px-5 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16">
              <div className="order-2 lg:order-1">
                <h2 className="mb-4 text-2xl font-bold lg:text-4xl">
                  Qualidade Premium
                </h2>
                <p className="text-muted-foreground mb-6 lg:text-lg">
                  Cada peça é cuidadosamente selecionada para oferecer o melhor
                  em qualidade, conforto e estilo. Descubra a diferença da moda
                  premium.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-primary/10 flex h-8 w-8 items-center justify-center rounded-full">
                      <span className="text-primary text-sm font-semibold">
                        ✓
                      </span>
                    </div>
                    <span className="text-sm lg:text-base">
                      Materiais de alta qualidade
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-primary/10 flex h-8 w-8 items-center justify-center rounded-full">
                      <span className="text-primary text-sm font-semibold">
                        ✓
                      </span>
                    </div>
                    <span className="text-sm lg:text-base">
                      Entrega rápida e segura
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-primary/10 flex h-8 w-8 items-center justify-center rounded-full">
                      <span className="text-primary text-sm font-semibold">
                        ✓
                      </span>
                    </div>
                    <span className="text-sm lg:text-base">
                      Atendimento personalizado
                    </span>
                  </div>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <Image
                  src="/banner-02.png"
                  alt="Qualidade Premium"
                  height={0}
                  width={0}
                  sizes="100vw"
                  className="h-auto w-full rounded-lg lg:rounded-2xl"
                />
              </div>
            </div>
          </section>

          <section>
            <ProductList
              products={newlyCreatedProducts}
              title="Novos produtos"
            />
          </section>

          <section className="bg-gradient-to-r from-purple-50 to-pink-50 px-5 py-12 lg:px-8 lg:py-20">
            <div className="mx-auto max-w-4xl text-center">
              <h2 className="mb-4 text-2xl font-bold lg:text-4xl">
                Fique por dentro das novidades
              </h2>
              <p className="text-muted-foreground mb-8 lg:text-lg">
                Seja a primeira a saber sobre lançamentos, promoções exclusivas
                e dicas de estilo
              </p>
              <div className="mx-auto flex max-w-md flex-col gap-4 sm:flex-row">
                <input
                  type="email"
                  placeholder="Seu melhor e-mail"
                  className="flex-1 rounded-full border border-gray-300 px-4 py-3 text-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-200 focus:outline-none"
                />
                <Button className="rounded-full px-8 py-3">Inscrever-se</Button>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
