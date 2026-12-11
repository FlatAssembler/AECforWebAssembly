# https://discord.com/channels/172018499005317120/172018499005317120/807727805080010804
cmake_minimum_required(VERSION 3.10)
project(AECForWebAssembly VERSION 3.6.3)

set(CMAKE_CXX_STANDARD 11)
set(CMAKE_CXX_STANDARD_REQUIRED true)

add_executable(aec AECforWebAssembly.cpp)

enable_testing()
# TODO: Some tests are dependent on others having been already run, I do not
# know enough about CMAKE to denote that.
add_test(NAME globalVariablesDeclarationTestCompiles
	      COMMAND aec globalVariablesDeclarationTest.aec
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
add_test(NAME globalVariablesDeclarationTestAssembles
	      COMMAND npx -q -p wabt wat2wasm globalVariablesDeclarationTest.wat
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
# TODO: Maybe we can add some test whether global variables are dealt with
# correctly, rather than whether the test just compiles and assembles.
# Of course, it is unlikely the "structureDeclarationTestRuns" would pass
# if that is not the case.
add_test(NAME emptyFunctionTestCompiles
	      COMMAND aec emptyFunctionTest.aec
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
add_test(NAME emptyFunctionTestAssembles
	      COMMAND npx -q -p wabt wat2wasm emptyFunctionTest.wat
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
# TODO: There is a small chance empty functions compile and assemble, but
# improperly. Maybe we should check for that somehow.
add_test(NAME structureDeclarationTestCompiles
	      COMMAND aec structureDeclarationTest.aec
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
add_test(NAME structureDeclarationTestAssembles
	      COMMAND npx -q -p wabt wat2wasm structureDeclarationTest.wat
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
add_test(NAME structureDeclarationTestRuns
	      COMMAND node structureDeclarationTest.js
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
add_test(NAME namedArgumentsTestCompiles
	      COMMAND aec namedArgumentsTest.aec
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
add_test(NAME namedArgumentsTestAssembles
	      COMMAND npx -q -p wabt wat2wasm namedArgumentsTest.wat
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
add_test(NAME namedArgumentsTestRuns
	      COMMAND node namedArgumentsTest.js
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
add_test(NAME leftHandSideConditionalTestCompiles
	      COMMAND aec leftHandSideConditionalTest.aec
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
add_test(NAME leftHandSideConditionalTestAssembles
	      COMMAND npx -q -p wabt wat2wasm leftHandSideConditionalTest.wat
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
add_test(NAME leftHandSideConditionalTestRuns
	      COMMAND node leftHandSideConditionalTest.js
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
add_test(NAME multiLineStringTestCompiles
	      COMMAND aec multiLineStringTest.aec
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
add_test(NAME multiLineStringTestAssembles
	      COMMAND npx -q -p wabt wat2wasm multiLineStringTest.wat
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
add_test(NAME multiLineStringTestRuns
	      COMMAND node multiLineStringTest.js
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
add_test(NAME chainedComparisonsTestCompiles
	      COMMAND aec chainedComparisonsTest.aec
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
add_test(NAME chainedComparisonsTestAssembles
	      COMMAND npx -q -p wabt wat2wasm chainedComparisonsTest.wat
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
add_test(NAME chainedComparisonsTestRuns
	      COMMAND node chainedComparisonsTest.js
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
add_test(NAME typeOfTestCompiles
	      COMMAND aec typeOfTest.aec
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
add_test(NAME typeOfTestAssembles
	      COMMAND npx -q -p wabt wat2wasm typeOfTest.wat
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
add_test(NAME typeOfTestRuns
	      COMMAND node typeOfTest.js
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
add_test(NAME HuffmanCodingCompiles
	      COMMAND aec HuffmanCodingInAEC/HuffmanCodingInAEC.aec
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
add_test(NAME HuffmanCodingAssembles
	      COMMAND npx -q -p wabt wat2wasm --output HuffmanCodingInAEC/HuffmanCodingInAEC.wasm HuffmanCodingInAEC/HuffmanCodingInAEC.wat
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
add_test(NAME HuffmanCodingRuns
	      COMMAND node automaticTest.js
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR}/HuffmanCodingInAEC)
add_test(NAME breakAndContinueTestCompiles
	      COMMAND aec break_and_continue_test.aec
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
add_test(NAME breakAndContinueTestAssembles
	      COMMAND npx -q -p wabt wat2wasm break_and_continue_test.wat
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
add_test(NAME breakAndContinueTestRuns
	      COMMAND node break_and_continue_test.js
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
add_test(NAME alignedAccessTestCompiles
	      COMMAND aec alignedAccessTest.aec
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
add_test(NAME alignedAccessTestAssembles
	      COMMAND npx -q -p wabt wat2wasm alignedAccessTest.wat
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
add_test(NAME alignedAccessTestRuns
	      COMMAND node alignedAccessTest.js
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})

      add_test(NAME tripleEqualTestCompiles
	      COMMAND aec tripleEqualTest.aec
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
      add_test(NAME tripleEqualTestAssembles
	      COMMAND npx -q -p wabt wat2wasm tripleEqualTest.wat
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
      add_test(NAME tripleEqualTestRuns
	      COMMAND node tripleEqualTest.js
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})

add_test(NAME RedBlackTreeCompiles
	COMMAND aec RedBlackTree/RedBlackTree.aec
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
add_test(NAME RedBlackTreeAssembles
	COMMAND npx -q -p wabt wat2wasm --output RedBlackTree/RedBlackTree.wasm RedBlackTree/RedBlackTree.wat
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
add_test(NAME RedBlackTreeRuns
	      COMMAND node automatedTest.js
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR}/RedBlackTree)
add_test(NAME AVLTreeCompiles
	COMMAND aec AVLInAEC/AVLInAEC.aec
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
add_test(NAME AVLTreeAssembles
	COMMAND npx -q -p wabt wat2wasm --output AVLInAEC/AVLInAEC.wasm AVLInAEC/AVLInAEC.wat
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
add_test(NAME AVLTreeRuns
	      COMMAND node automatedTest.js
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR}/AVLInAEC)
add_test(NAME SplayTreeCompiles
	      COMMAND aec SplayTree/SplayTree.aec
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
add_test(NAME SplayTreeAssembles
	      COMMAND npx -q -p wabt wat2wasm --output SplayTree/SplayTree.wasm SplayTree/SplayTree.wat
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
add_test(NAME SplayTreeRuns
	      COMMAND node automatedTest.js
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR}/SplayTree)
add_test(NAME GrayCodeCompiles
	      COMMAND aec GrayCode/gray.aec
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
add_test(NAME GrayCodeAssembles
              COMMAND npx -q -p wabt wat2wasm --output GrayCode/gray.wasm GrayCode/gray.wat
              WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})
add_test(NAME GrayCodeRuns
	      COMMAND node automaticTest.js
	      WORKING_DIRECTORY ${CMAKE_SOURCE_DIR}/GrayCode)
