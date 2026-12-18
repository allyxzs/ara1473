.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1473 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1473 demo

grafico:
	./bin/ara1473 grafico > assets/grafico.svg

serve:
	./bin/ara1473 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1473 grafico > /tmp/ara1473-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1473-grafico-check.svg
	./bin/ara1473 demo > /dev/null
	./bin/ara1473 split exemplo/double.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
